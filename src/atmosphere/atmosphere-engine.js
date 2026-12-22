/* N.U Atmospheric Foundation Engine V6.0.1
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
      <linearGradient id="nu-sky" x2="0" y2="1"><stop id="nu-stop-top" offset="0"/><stop id="nu-stop-mid" offset=".56"/><stop id="nu-stop-bottom" offset="1"/></linearGradient>
      <linearGradient id="nu-depth" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#071321" stop-opacity=".42"/></linearGradient>
      <linearGradient id="nu-haze" x2="0" y2="1"><stop offset="0" stop-color="#d5e0e5" stop-opacity="0"/><stop offset="1" stop-color="#d5e0e5" stop-opacity=".72"/></linearGradient>
      <filter id="nu-soft"><feGaussianBlur stdDeviation="18"/></filter>
      <filter id="nu-cloud-blur"><feGaussianBlur stdDeviation="1.2"/></filter>
      <filter id="nu-grain"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .13"/></feComponentTransfer></filter>
    </defs>
    <g id="L01" class="nu-layer"><rect width="1920" height="1080" fill="url(#nu-sky)"/></g>
    <g id="L02" class="nu-layer"><rect width="1920" height="1080" fill="url(#nu-depth)"/></g>
    <g id="L03" class="nu-layer"><path d="M0 520 Q480 420 960 540 T1920 500 V1080 H0Z" fill="#b9c9d1" opacity=".10" filter="url(#nu-soft)"/></g>
    <g id="L04" class="nu-layer nu-cloud-far"><g class="nu-motion"><path d="M-100 390 Q80 300 260 360 T590 350 Q760 260 930 340 T1260 320 Q1460 250 1660 330 T2050 310 L2050 570 Q1780 520 1530 560 T1010 550 T500 570 T-100 540Z" fill="#c1d0d6" opacity=".32" filter="url(#nu-cloud-blur)"/></g></g>
    <g id="L05" class="nu-layer nu-cloud-mid"><g class="nu-motion nu-motion-reverse"><path d="M-80 530 Q100 420 300 500 Q470 390 660 490 Q850 400 1050 500 Q1260 390 1450 480 Q1640 390 1830 490 L2000 650 Q1700 610 1440 680 T900 660 T350 690 T-80 650Z" fill="#d0d8dc" opacity=".34" filter="url(#nu-soft)"/></g></g>
    <g id="L06" class="nu-layer nu-cloud-near"><path d="M-100 730 Q100 610 300 710 Q500 590 720 710 Q930 600 1120 700 Q1340 590 1530 710 Q1740 610 2020 720 L2020 900 Q1700 850 1400 900 T820 890 T240 920 T-100 880Z" fill="#dce3e5" opacity=".22" filter="url(#nu-soft)"/></g>
    <g id="L07" class="nu-layer"><rect width="1920" height="1080" fill="#020914" opacity=".32" id="nu-shadow"/></g>
    <g id="L08" class="nu-layer"><rect width="1920" height="1080" fill="url(#nu-haze)" id="nu-haze-layer" opacity=".2"/><g class="nu-weather" id="nu-weather-layer"><path d="M0 0H1920V1080H0Z" fill="#9eabb4" opacity=".10"/></g></g>
    <g id="L09" class="nu-layer nu-texture" opacity=".28"><rect width="100%" height="100%" filter="url(#nu-grain)" opacity=".32"/></g>
    <g id="L10" class="nu-layer"><rect width="1920" height="1080" fill="none" stroke="#020812" stroke-width="100" opacity=".12"/></g>
  </svg>`;
  class NUAtmosphereEngine{
    constructor(options){
      this.options=Object.assign({profile:"A00",quality:null,motion:"auto",role:"default"},options||{});
      this.root=null;this.manager=null;this.budget=0;this.listeners=[];this.started=false;
      this.profileName="A00";this.quality=7;this.destroyed=false;
    }
    resolve(context){
      const c=Object.assign({},this.options,context||{});
      const profile=PROFILES[c.profile]?c.profile:(c.role==="content"?"A01":c.role==="cinematic"?"A02":c.role==="landing"?"A00":"A00");
      const env=this.manager&&this.manager.getProfile()?this.manager.getProfile().environment:{};
      const budget=this.budget||0.075;
      const budgetQuality=clamp(Math.round(1+(budget/.075)*6),1,10);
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
      root.document.body.prepend(this.root);
      if(this.manager){
        this.manager.registerSubsystem("sky",{weight:15,min:0,priority:60,onBudget:(budget)=>{this.budget=budget;this.refresh();}});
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
    refresh(context){this.apply(this.resolve(context));}
    setProfile(profile){if(PROFILES[profile]){this.options.profile=profile;this.refresh();}}
    setQuality(level){this.options.quality=clamp(Math.round(Number(level)||7),1,10);this.refresh();}
    destroy(){
      this.listeners.forEach(fn=>{try{fn();}catch(_){}});this.listeners=[];
      if(this.manager)this.manager.registerSubsystem("sky",{weight:15,min:0,priority:60,onBudget:null});
      if(this.root)this.root.remove();
      this.root=null;this.started=false;this.destroyed=true;
    }
    getStatus(){return {version:"6.0.1",profile:this.profileName,quality:this.quality,layers:10,celestialObjects:false,budget:this.budget};}
  }
  root.NUAtmosphereEngine=NUAtmosphereEngine;
  root.NUAtmosphere=root.NUAtmosphere||new NUAtmosphereEngine();
})(typeof window!=="undefined"?window:globalThis);
