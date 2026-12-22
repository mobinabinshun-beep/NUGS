/* N.U Celestial Engine V8.6
 * Transparent first-person celestial overlay for NUAtmosphereEngine.
 * Preview artwork is not ephemeris data. No sky/cloud/haze ownership.
 */
(function(root){
  "use strict";
  const NS="http://www.w3.org/2000/svg";
  const WIDTH=1920, HEIGHT=1080, HALF=540;
  const DEFAULTS={x:0.5609,y:0,z:2.0,latitude:null,longitude:null,yawDeg:0,pitchDeg:0,rollDeg:0};
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const norm=(v)=>((v%360)+360)%360;
  class NUCelestialEngine{
    constructor(options){
      this.options=Object.assign({},DEFAULTS,options||{});
      this.root=null;this.svg=null;this.manager=null;this.started=false;
      this.listeners=[];this.budget=0;this.destroyed=false;
    }
    async start(manager,options){
      if(this.started)return this;
      Object.assign(this.options,options||{});
      this.manager=manager||root.NUResourceManager||null;
      const response=await root.fetch("./src/celestial/celestial-layer-preview.svg",{cache:"no-cache"});
      if(!response.ok)throw new Error("NU celestial preview failed to load: "+response.status);
      const source=await response.text();
      const parsed=new root.DOMParser().parseFromString(source,"image/svg+xml");
      if(parsed.querySelector("parsererror"))throw new Error("NU celestial SVG is not valid XML");
      const svg=parsed.documentElement;
      if(svg.namespaceURI!==NS||svg.localName!=="svg")throw new Error("NU celestial asset must be an SVG document");
      this.root=root.document.createElement("div");
      this.root.id="nu-celestial-root";
      this.root.setAttribute("aria-hidden","true");
      this.root.dataset.engine="NUCelestialEngine";
      this.root.appendChild(root.document.importNode(svg,true));
      root.document.body.appendChild(this.root);
      this.svg=this.root.querySelector("svg");
      this.preparePanorama();
      if(this.manager){
        this.manager.registerSubsystem("celestial",{domain:"world",budgetKey:"cosmos",weight:18,min:0,priority:52,onBudget:b=>{this.budget=b;this.refreshQuality();}});
        this.listeners.push(this.manager.on("visibility",e=>{if(this.root)this.root.dataset.paused=String(!!e.hidden);}));
      }
      this.applyCamera();
      this.refreshQuality();
      this.started=true;
      return this;
    }
    preparePanorama(){
      const layer=this.svg.querySelector("#nu-celestial-layer");
      if(!layer)return;
      const parent=layer.parentNode;
      const wrap=this.svg.ownerDocument.createElementNS(NS,"g");
      wrap.id="nu-ce-panorama";
      parent.insertBefore(wrap,layer);
      const left=layer.cloneNode(true),right=layer.cloneNode(true);
      [left,layer,right].forEach((node,i)=>{
        if(i!==1){
          node.removeAttribute("id");
          node.querySelectorAll("[id]").forEach(el=>el.removeAttribute("id"));
        }
        node.setAttribute("data-panorama-copy",String(i-1));
        node.setAttribute("transform","translate("+((i-1)*WIDTH)+" 0)");
        wrap.appendChild(node);
      });
      this.panorama=wrap;
      this.polaris=this.svg.querySelectorAll('[data-object-type="reference-star"]');
    }
    setObserver(position){
      Object.assign(this.options,position||{});
      this.applyCamera();
      return this.getStatus();
    }
    setCamera(camera){
      Object.assign(this.options,camera||{});
      this.applyCamera();
      return this.getStatus();
    }
    applyCamera(){
      if(!this.svg)return;
      const o=this.options;
      const yaw=norm(Number(o.yawDeg)||0),pitch=clamp(Number(o.pitchDeg)||0,-89,89);
      const latitude=Number.isFinite(Number(o.latitude))&&o.latitude!==null?clamp(Number(o.latitude),-90,90):null;
      // Move the camera viewport through a three-tile panorama. This is more
      // reliable than translating the clipped celestial group itself.
      const offset=yaw/360*WIDTH;
      const viewY=-(pitch/180*HEIGHT);
      this.svg.setAttribute("viewBox",offset+" "+viewY+" "+WIDTH+" "+HEIGHT);
      if(this.root){this.root.dataset.cameraYaw=String(yaw);this.root.dataset.cameraPitch=String(pitch);}
      if(this.panorama)this.panorama.removeAttribute("transform");
      this.svg.querySelector("#nu-celestial-layer")?.setAttribute("data-camera-yaw-deg",String(yaw));
      this.svg.querySelector("#nu-celestial-layer")?.setAttribute("data-camera-pitch-deg",String(pitch));
      this.svg.querySelector("#nu-celestial-layer")?.setAttribute("data-camera-forward",yaw===0?"north":"rotated-from-north");
      if(latitude!==null){
        const y=HALF*(90-latitude)/90;
        this.svg.querySelectorAll('[data-object-type="reference-star"]').forEach(el=>{
          el.setAttribute("transform","translate(960 "+y+")");
          el.setAttribute("data-runtime-elevation-deg",String(latitude));
          el.setAttribute("data-position-mode","latitude-derived-preview");
          el.setAttribute("data-preview-only","true");
        });
      }
      this.svg.querySelectorAll('[data-position-mode="art-direction-preview"]').forEach(el=>{
        el.setAttribute("data-runtime-position","ephemeris-required");
      });
      this.svg.dataset.observerX=String(o.x);
      this.svg.dataset.observerY=String(o.y);
      this.svg.dataset.observerZ=String(o.z);
      this.svg.dataset.seaLevelY="0";
      this.svg.dataset.northAxis="-Z";
    }
    refreshQuality(){
      if(!this.root)return;
      const maxBudget=this.manager&&this.manager.getMaxChildBudget?this.manager.getMaxChildBudget("world","cosmos"):0;
      const ratio=maxBudget>0?clamp(this.budget/maxBudget,0,1):.7;
      const q=clamp(Math.round(1+ratio*9),1,10);
      this.root.dataset.quality=String(q);
      this.root.style.setProperty("--nu-ce-opacity",String(.55+q*.045));
    }
    getStatus(){
      return {version:"8.6",started:this.started,projection:"equirectangular-360x180",camera:"first-person",forward:"north",yawDeg:norm(Number(this.options.yawDeg)||0),pitchDeg:Number(this.options.pitchDeg)||0,observer:{x:this.options.x,y:this.options.y,z:this.options.z,seaLevelY:0},latitude:this.options.latitude,ephemeris:"not-implemented",previewOnly:true,budget:this.budget};
    }
    destroy(){
      this.listeners.forEach(fn=>{try{fn();}catch(_){}});this.listeners=[];
      if(this.manager)this.manager.unregisterSubsystem("celestial");
      if(this.root)this.root.remove();
      this.root=null;this.svg=null;this.panorama=null;this.started=false;this.destroyed=true;
    }
  }
  root.NUCelestialEngine=NUCelestialEngine;
  root.NUCelestial=root.NUCelestial||new NUCelestialEngine();
})(typeof window!=="undefined"?window:globalThis);
