/* N.U Earth Environment Engine v1.1.0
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
      // Smooth local-clock illumination curve: 06:00 sunrise, 18:00 sunset approximation.
      const angle=(h-6)*Math.PI/12;
      this.daylight=clamp(Math.sin(angle)*.5+.5,0,1);
      this.twilight=clamp(1-Math.abs(this.daylight-.5)*2,0,1);
      this.phase=h<4.5||h>=19.5?"night":h<6.5||h>=17.5?"dusk":"day";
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
