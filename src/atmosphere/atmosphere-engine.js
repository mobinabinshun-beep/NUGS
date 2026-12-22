/* N.U Atmospheric Foundation Engine V6.3.0
 * Ten-layer SVG atmosphere renderer; controlled by NUResourceManager.
 * No celestial objects or visible light sources are rendered.
 */
(function(root){
  "use strict";
  const NS="http://www.w3.org/2000/svg";
  const PROFILES={
    A00:{top:"#071321",mid:"#18334c",bottom:"#526a7c",far:.30,midCloud:.52,near:.34,haze:.20,shadow:.32,weather:"clear"},
    A01:{top:"#17283a",mid:"#344b60",bottom:"#71808a",far:.20,midCloud:.30,near:.12,haze:.12,shadow:.16,weather:"clear"},
    A02:{top:"#030914",mid:"#10243a",bottom:"#354b62",far:.44,midCloud:.66,near:.46,haze:.12,shadow:.52,weather:"clear"},
    A03:{top:"#526d83",mid:"#9aaeb9",bottom:"#d2c9b7",far:.16,midCloud:.24,near:.12,haze:.32,shadow:.08,weather:"clear"},
    A04:{top:"#344657",mid:"#667783",bottom:"#a2a9a7",far:.52,midCloud:.72,near:.38,haze:.26,shadow:.28,weather:"overcast"},
    A05:{top:"#111a29",mid:"#293646",bottom:"#58616a",far:.62,midCloud:.82,near:.56,haze:.18,shadow:.68,weather:"storm"},
    A06:{top:"#526879",mid:"#879da7",bottom:"#c0c6c2",far:.12,midCloud:.18,near:.08,haze:.62,shadow:.06,weather:"mist"},
    A07:{top:"#020712",mid:"#09182b",bottom:"#1c3046",far:.24,midCloud:.30,near:.18,haze:.08,shadow:.48,weather:"clear"},
    A08:{top:"#263443",mid:"#526575",bottom:"#89969b",far:.32,midCloud:.46,near:.22,haze:.18,shadow:.30,weather:"overcast"},
    A09:{top:"#101e2e",mid:"#24394c",bottom:"#40576a",far:.08,midCloud:.08,near:.02,haze:.08,shadow:.10,weather:"clear"}
  };
  const QUALITY={
    1:{texture:0,far:.55,mid:.55,near:0,blur:2.8,drift:0},
    2:{texture:.08,far:.62,mid:.62,near:.08,blur:2.5,drift:0},
    3:{texture:.12,far:.70,mid:.70,near:.12,blur:2.2,drift:0},
    4:{texture:.16,far:.76,mid:.76,near:.16,blur:1.9,drift:240},
    5:{texture:.20,far:.82,mid:.82,near:.20,blur:1.6,drift:220},
    6:{texture:.24,far:.88,mid:.88,near:.24,blur:1.3,drift:200},
    7:{texture:.28,far:.94,mid:.94,near:.28,blur:1.1,drift:180},
    8:{texture:.32,far:1,mid:1,near:.32,blur:.9,drift:160},
    9:{texture:.36,far:1,mid:1,near:.36,blur:.7,drift:145},
    10:{texture:.40,far:1,mid:1,near:.40,blur:.5,drift:130}
  };
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const svgMarkup=`
  <svg xmlns="${NS}" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" role="presentation" aria-hidden="true">
    <defs>
      <linearGradient id="nu-sky" x1="0" y1="0" x2="0" y2="1"><stop id="nu-stop-top" offset="0"/><stop id="nu-stop-mid" offset=".56"/><stop id="nu-stop-bottom" offset="1"/></linearGradient>
      <linearGradient id="nu-depth" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".55" stop-color="#071321" stop-opacity=".02"/><stop offset="1" stop-color="#071321" stop-opacity=".42"/></linearGradient>
      <linearGradient id="nu-haze" x2="0" y2="1"><stop offset="0" stop-color="#d5e0e5" stop-opacity="0"/><stop offset="1" stop-color="#d5e0e5" stop-opacity=".72"/></linearGradient>
      <filter id="nu-soft" x="-15%" y="-30%" width="130%" height="160%"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="nu-cloud-blur"><feGaussianBlur stdDeviation="1.2"/></filter>
      <filter id="nu-grain"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .10"/></feComponentTransfer></filter>
      <!-- Seamless 360-degree equirectangular cloud tile: left/right edges share identical contours. -->
      <pattern id="nu-cloud-tile" patternUnits="userSpaceOnUse" width="3840" height="1080">
        <rect width="1920" height="1080" fill="transparent"/>
        <path d="M0 390 C240 330 420 410 640 360 S1040 410 1280 355 S1680 405 1920 390 L1920 570 C1680 550 1500 590 1280 560 S880 590 640 560 S240 590 0 570Z" fill="#c1d0d6" opacity=".30" filter="url(#nu-soft)"/>
        <path d="M0 550 C220 480 420 570 640 510 S1040 570 1280 510 S1700 570 1920 530 L1920 740 C1680 700 1500 760 1280 720 S880 760 640 720 S220 760 0 730Z" fill="#d0d8dc" opacity=".30" filter="url(#nu-soft)"/>
        <path d="M0 740 C240 680 420 760 640 710 S1040 770 1280 710 S1680 760 1920 740 L1920 940 C1680 900 1500 950 1280 920 S880 950 640 920 S240 950 0 930Z" fill="#dce3e5" opacity=".18" filter="url(#nu-soft)"/>
        <path d="M0 470 C240 430 420 490 640 450 S1040 490 1280 450 S1680 490 1920 470" fill="none" stroke="#e1e8ed" stroke-width="42" stroke-opacity=".055" filter="url(#nu-soft)"/>
        <!-- Second distinct 180-degree sector: avoid a 1920-unit repeating cloud tile that made yaw look stationary. -->
        <path d="M1920 390 C2160 330 2340 410 2560 360 S2960 410 3200 355 S3600 405 3840 390 L3840 570 C3600 550 3420 590 3200 560 S2800 590 2560 560 S2160 590 1920 570Z" fill="#c1d0d6" opacity=".24" filter="url(#nu-soft)"/>
        <path d="M1920 550 C2140 480 2340 570 2560 510 S2960 570 3200 510 S3620 570 3840 530 L3840 740 C3600 700 3420 760 3200 720 S2800 760 2560 720 S2140 760 1920 730Z" fill="#d0d8dc" opacity=".25" filter="url(#nu-soft)"/>
        <path d="M1920 740 C2160 680 2340 760 2560 710 S2960 770 3200 710 S3600 760 3840 740 L3840 940 C3600 900 3420 950 3200 920 S2800 950 2560 920 S2160 950 1920 930Z" fill="#dce3e5" opacity=".16" filter="url(#nu-soft)"/>
        <path d="M1920 470 C2160 430 2340 490 2560 450 S2960 490 3200 450 S3600 490 3840 470" fill="none" stroke="#e1e8ed" stroke-width="42" stroke-opacity=".045" filter="url(#nu-soft)"/>
      </pattern>
    </defs>
    <g id="L01" class="nu-layer"><rect width="1920" height="1080" fill="url(#nu-sky)"/></g>
    <g id="L02" class="nu-layer"><rect width="1920" height="1080" fill="url(#nu-depth)"/></g>
    <g id="L03" class="nu-layer"><rect width="1920" height="1080" fill="#8299ae" opacity=".08" filter="url(#nu-soft)"/></g>
    <g id="L04" class="nu-layer nu-cloud-far"><g class="nu-panorama"><rect x="0" y="0" width="3840" height="1080" fill="url(#nu-cloud-tile)"/></g></g>
    <g id="L05" class="nu-layer nu-cloud-mid"><g class="nu-panorama nu-panorama-reverse"><rect x="0" y="0" width="3840" height="1080" fill="url(#nu-cloud-tile)" transform="translate(0 90)" opacity=".72"/></g></g>
    <g id="L06" class="nu-layer nu-cloud-near"><path d="M-80 820 Q140 680 340 790 Q540 660 760 790 Q960 670 1160 790 Q1370 660 1580 790 Q1780 680 2000 800 L2000 1120 H-80Z" fill="#dce3e5" opacity=".16" filter="url(#nu-soft)"/></g>
    <g id="L07" class="nu-layer"><rect width="1920" height="1080" fill="#020914" opacity=".32" id="nu-shadow"/></g>
    <g id="L08" class="nu-layer"><rect width="1920" height="1080" fill="url(#nu-haze)" id="nu-haze-layer" opacity=".2"/></g>
    <g id="L09" class="nu-layer nu-texture" opacity=".20"><rect width="1920" height="1080" filter="url(#nu-grain)" opacity=".32"/></g>
    <g id="L10" class="nu-layer"><rect width="1920" height="1080" fill="none" stroke="#020812" stroke-width="100" opacity=".10"/></g>
    <!-- Celestial layer intentionally absent: no sun, moon, stars, planets or visible light source. -->
  </svg>`
  class NUAtmosphereEngine{
    constructor(options){
      this.options=Object.assign({profile:"A00",quality:null,motion:"auto",role:"default"},options||{});
      this.root=null;this.svg=null;this.panorama=null;this.manager=null;this.budget=0;this.listeners=[];this.started=false;
      this.profileName="A00";this.quality=7;this.destroyed=false;this.cameraYawDeg=0;this.cameraPitchDeg=0;
    }
    resolve(context){
      const c=Object.assign({},this.options,context||{});
      const profile=PROFILES[c.profile]?c.profile:(c.role==="content"?"A01":c.role==="cinematic"?"A02":c.role==="landing"?"A00":"A00");
      const env=this.manager&&this.manager.getProfile()?this.manager.getProfile().environment:{};
      const budget=Number.isFinite(this.budget)?this.budget:0;
      const maxBudget=this.manager&&this.manager.getMaxChildBudget?this.manager.getMaxChildBudget("world","atmosphere"):0;const budgetQuality=maxBudget>0?clamp(Math.round(1+(budget/maxBudget)*9),1,10):7;
      const quality=clamp(Math.round(c.quality==null?budgetQuality:Number(c.quality)||budgetQuality),1,10);
      const reduced=!!(env&&env.reducedMotion)||c.motion==="off"||(c.motion==="auto"&&root.matchMedia&&root.matchMedia("(prefers-reduced-motion: reduce)").matches);
      return {profile,quality,motion:reduced?"off":"on",weather:c.weather||PROFILES[profile].weather,celestialObjects:false};
    }
    apply(config){
      if(!this.root)return;
      const p=PROFILES[config.profile],q=QUALITY[config.quality];
      this.profileName=config.profile;this.quality=config.quality;
      this.root.dataset.profile=config.profile;
      this.root.dataset.quality=String(config.quality);
      this.root.dataset.motion=config.motion;
      this.root.dataset.weather=config.weather;
      const stops=this.root.querySelectorAll("#nu-stop-top,#nu-stop-mid,#nu-stop-bottom");
      [p.top,p.mid,p.bottom].forEach((color,i)=>stops[i].setAttribute("stop-color",color));
      this.root.style.setProperty("--nu-far",String(p.far*q.far));
      this.root.style.setProperty("--nu-mid",String(p.midCloud*q.mid));
      this.root.style.setProperty("--nu-near",String(p.near*q.near));
      this.root.style.setProperty("--nu-weather",p.weather==="clear"?"0":String(p.haze));
      this.root.style.setProperty("--nu-drift",q.drift+"s");
      this.root.querySelector("#nu-shadow").setAttribute("opacity",String(p.shadow));
      this.root.querySelector("#nu-haze-layer").setAttribute("opacity",String(p.haze));
      this.root.querySelector("#L03").setAttribute("opacity",String(p.haze));
      const blur=this.root.querySelector("#nu-cloud-blur feGaussianBlur");
      blur.setAttribute("stdDeviation",String(q.blur));
    }
    start(manager,options){
      if(this.started)return this;
      this.manager=manager||root.NUResourceManager;
      Object.assign(this.options,options||{});
      this.root=root.document.createElement("div");
      this.root.id="nu-atmosphere-root";
      this.root.setAttribute("aria-hidden","true");
      this.root.innerHTML=svgMarkup;
      this.svg=this.root.querySelector("svg");
      this.preparePanorama();
      root.document.body.prepend(this.root);
      this.applyCamera();
      if(this.manager){
        this.manager.registerSubsystem("sky",{domain:"world",budgetKey:"atmosphere",weight:20,min:0,priority:60,onBudget:(budget)=>{this.budget=budget;this.refresh();}});
        this.listeners.push(this.manager.on("network",()=>this.refresh()));
        this.listeners.push(this.manager.on("budget",()=>{const sub=this.manager.getSubsystem("sky");if(sub){this.budget=sub.budget;this.refresh();}}));
        this.listeners.push(this.manager.on("visibility",e=>{if(this.root)this.root.dataset.paused=String(!!e.hidden);}));
        const env=this.manager.getProfile()&&this.manager.getProfile().environment;
        if(env&&env.reducedMotion)this.options.motion="off";
      }
      this.refresh();
      if(root.matchMedia){
        const media=root.matchMedia("(prefers-reduced-motion: reduce)");
        const handler=()=>{this.options.motion="auto";this.refresh();};
        if(media.addEventListener){media.addEventListener("change",handler);this.listeners.push(()=>media.removeEventListener("change",handler));}
      }
      this.started=true;
      return this;
    }
    preparePanorama(){
      if(!this.svg||this.panorama)return;
      const layers=Array.from(this.svg.children).filter(node=>node.classList&&node.classList.contains("nu-layer"));
      if(!layers.length)return;
      const wrap=this.svg.ownerDocument.createElementNS(NS,"g");
      wrap.setAttribute("id","nu-atmosphere-panorama");
      this.svg.insertBefore(wrap,layers[0]);
      const stripIds=node=>{
        node.removeAttribute("id");
        node.querySelectorAll("[id]").forEach(el=>el.removeAttribute("id"));
      };
      layers.forEach(layer=>{
        const left=layer.cloneNode(true),right=layer.cloneNode(true);
        stripIds(left);stripIds(right);
        left.setAttribute("transform","translate(-1920 0)");
        layer.setAttribute("transform","translate(0 0)");
        right.setAttribute("transform","translate(1920 0)");
        wrap.append(left,layer,right);
      });
      this.panorama=wrap;
    }
    setCamera(camera){
      const yaw=Number(camera&&camera.yawDeg),pitch=Number(camera&&camera.pitchDeg);
      if(Number.isFinite(yaw))this.cameraYawDeg=((yaw%360)+360)%360;
      if(Number.isFinite(pitch))this.cameraPitchDeg=clamp(pitch,-89,89);
      this.applyCamera();
      return this.getStatus();
    }
    applyCamera(){
      if(!this.root||!this.svg)return;
      const offset=this.cameraYawDeg/360*1920;
      const vertical=-(this.cameraPitchDeg/180*1080);
      this.svg.setAttribute("viewBox",offset+" "+vertical+" 1920 1080");
      this.root.dataset.cameraYaw=String(this.cameraYawDeg);
      this.root.dataset.cameraPitch=String(this.cameraPitchDeg);
    }
    refresh(context){this.apply(this.resolve(context));}
    setProfile(profile){if(PROFILES[profile]){this.options.profile=profile;this.refresh();}}
    setQuality(level){this.options.quality=clamp(Math.round(Number(level)||7),1,10);this.refresh();}
    destroy(){
      this.listeners.forEach(fn=>{try{fn();}catch(_){}});this.listeners=[];
      if(this.manager)this.manager.unregisterSubsystem("sky");
      if(this.root)this.root.remove();
      this.root=null;this.svg=null;this.panorama=null;this.started=false;this.destroyed=true;this.budget=0;
    }
    getStatus(){return {version:"6.3.0",cameraYawDeg:this.cameraYawDeg,cameraPitchDeg:this.cameraPitchDeg,projection:"equirectangular-360x180",profile:this.profileName,quality:this.quality,layers:10,celestialObjects:false,budget:this.budget};}
  }
  root.NUAtmosphereEngine=NUAtmosphereEngine;
  root.NUAtmosphere=root.NUAtmosphere||new NUAtmosphereEngine();
})(typeof window!=="undefined"?window:globalThis);
