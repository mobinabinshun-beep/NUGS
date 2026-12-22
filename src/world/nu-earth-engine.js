/* N.U Earth Environment Engine v1.2.0
 * Local-clock day/night presentation proxy. No geolocation or solar ephemeris is implied.
 */
(function(root){
  "use strict";
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  class NUEarthEngine{
    constructor(){
      this.time=null;this.unsubscribe=null;this.running=false;this.budget=0;
      this.daylight=0;this.twilight=0;this.phase="unknown";this.rootEl=null;this.updates=0;
    }
    start(){
      if(this.running)return this.getStatus();
      this.running=true;this.rootEl=root.document&&root.document.querySelector("#nu-scene-experience");
      const time=root.NUTimeEngine;
      if(time){
        this.unsubscribe=time.onChange(t=>this.update(t));
        this.update(time.last||time.now());
        if(!time.getStatus().running)time.start();
      }
      return this.getStatus();
    }
    update(t){
      if(!t||!Number.isFinite(t.hour))return this.getStatus();
      const h=t.hour+t.minute/60+(t.second||0)/3600;
      // Smooth local-clock proxy: dawn 05:00–07:00, day 07:00–17:00,
      // dusk 17:00–19:00. Deliberately not latitude/season-aware solar physics.
      const smooth=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u);};
      const dawn=smooth(5,7,h),dusk=1-smooth(17,19,h);
      this.daylight=clamp(Math.min(dawn,dusk),0,1);
      this.twilight=clamp(Math.max(smooth(4.5,6.5,h)*(1-smooth(6.5,7.5,h)),smooth(16.5,17.5,h)*(1-smooth(17.5,19.5,h))),0,1);
      this.phase=h<4.5||h>=19.5?"night":h<7?"dawn":h<17?"day":"dusk";
      const d=root.document;
      if(!this.rootEl&&d)this.rootEl=d.querySelector("#nu-scene-experience");
      if(this.rootEl){
        this.rootEl.style.setProperty("--nu-daylight",this.daylight.toFixed(3));
        this.rootEl.style.setProperty("--nu-twilight",this.twilight.toFixed(3));
        this.rootEl.dataset.dayphase=this.phase;
      }
      this.time=t;this.updates++;
      if(root.dispatchEvent&&typeof root.CustomEvent==="function"){
        root.dispatchEvent(new root.CustomEvent("nu:earth-environment",{detail:this.getStatus()}));
      }
      return this.getStatus();
    }
    setBudget(value){this.budget=clamp(Number(value)||0,0,1);}
    getStatus(){
      return{running:this.running,budget:this.budget,daylight:Number(this.daylight.toFixed(3)),
        twilight:Number(this.twilight.toFixed(3)),phase:this.phase,updates:this.updates,
        source:"device-local-clock-visual-proxy",scientificEphemeris:false};
    }
    stop(){
      if(this.unsubscribe)this.unsubscribe();this.unsubscribe=null;this.running=false;
      return this.getStatus();
    }
  }
  root.NUEarthEngine=root.NUEarthEngine||new NUEarthEngine();
  root.NUEarthEngineClass=NUEarthEngine;
})(typeof window!=="undefined"?window:globalThis);
