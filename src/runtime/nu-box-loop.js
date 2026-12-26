/* NUGS Box Loop controller — Stage D3
 * One elapsed-time timeline; separate world and camera coordinates.
 * This is a staged, one-pass review segment. No visible reset is performed.
 */
(function(root){
  "use strict";
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
  const easeOut=t=>1-Math.pow(1-clamp(t,0,1),3);
  class NUGSBoxLoop{
    constructor(){
      this.root=null;this.world=null;this.a=null;this.b=null;this.lid=null;
      this.raf=0;this.elapsed=0;this.last=0;this.running=false;this.reduced=false;
      this.duration=2.65;this.travel=96;this.apex=46;this.cameraDelay=.12;
      this.onVisibility=()=>{this.last=0;if(!document.hidden&&this.running)this.request();};
      this.onResize=()=>this.updateProfile();
    }
    start(){
      this.root=document.querySelector(".nu-box-loop-scene");
      if(!this.root)return false;
      this.world=this.root.querySelector(".nu-box-loop-world");
      this.a=this.root.querySelector(".nu-carton-a");
      this.b=this.root.querySelector(".nu-carton-b");
      this.lid=this.a.querySelector(".nu-carton-lid");
      this.updateProfile();
      const mq=root.matchMedia&&root.matchMedia("(prefers-reduced-motion: reduce)");
      this.reduced=!!(mq&&mq.matches);
      if(mq&&mq.addEventListener)mq.addEventListener("change",()=>{this.reduced=mq.matches;});
      document.addEventListener("visibilitychange",this.onVisibility);
      root.addEventListener("resize",this.onResize,{passive:true});
      this.running=true;
      if(this.reduced){this.render(this.duration);return true;}
      this.request();
      return true;
    }
    updateProfile(){
      if(!this.root)return;
      const w=this.root.clientWidth||440;
      const mobile=w<=480;
      const size=mobile?34:40;
      const ground=mobile?128:136;
      this.root.style.setProperty("--nu-carton-size",size+"px");
      this.root.style.setProperty("--nu-ground-y",ground+"px");
      this.travel=size*2.4;
      this.apex=size*1.15;
      this.root.dataset.profile=mobile?"mobile":"desktop";
    }
    request(){
      if(!this.running||this.raf||document.hidden)return;
      this.raf=root.requestAnimationFrame(now=>this.tick(now));
    }
    tick(now){
      this.raf=0;
      if(!this.running||document.hidden)return;
      if(this.last)this.elapsed+=Math.min(.05,(now-this.last)/1000);
      this.last=now;
      this.render(Math.min(this.duration,this.elapsed));
      if(this.elapsed<this.duration)this.request();
      else{
        this.root.dataset.stage="hold";
        this.running=false;
      }
    }
    render(t){
      const open=easeOut((t-.08)/.55);
      const launch=easeOut((t-.55)/.38);
      const travelProgress=smooth((t-.78)/1.62);
      const cameraProgress=smooth((t-.55-this.cameraDelay)/1.85);
      const jumpProgress=clamp((t-.72)/1.85,0,1);
      const jumpY=this.apex*4*jumpProgress*(1-jumpProgress);
      const worldX=-this.travel*travelProgress;
      const cameraX=-this.travel*cameraProgress;
      const aScreenX=this.root.clientWidth/2-cameraX;
      const fadeStart=this.root.clientWidth/2+this.travel*.72;
      const fade=easeOut((aScreenX-fadeStart)/(this.root.clientWidth*.22));
      const bScale=.55;
      this.lid.style.transform="perspective(90px) rotateX("+(-118*open)+"deg)";
      this.a.style.opacity=String(1-fade);
      this.b.style.opacity=String(launch);
      this.b.style.setProperty("--world-x",worldX.toFixed(2)+"px");
      this.b.style.setProperty("--jump-y",jumpY.toFixed(2)+"px");
      this.b.style.setProperty("--carton-scale",String(bScale));
      this.world.style.setProperty("--nu-camera-shift",(-cameraX).toFixed(2)+"px");
      this.root.dataset.stage=t<.55?"lid-opening":t<.95?"emergence":t<2.35?"camera-follow":"settling";
      this.root.dataset.motion="screen-rtl-world";
    }
    stop(){
      this.running=false;
      if(this.raf)root.cancelAnimationFrame(this.raf);
      this.raf=0;
      document.removeEventListener("visibilitychange",this.onVisibility);
      root.removeEventListener("resize",this.onResize);
    }
  }
  const controller=new NUGSBoxLoop();
  root.NUGSBoxLoop=controller;
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>controller.start(),{once:true});
  else controller.start();
})(window);
