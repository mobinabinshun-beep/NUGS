/* N.U Earth Environment Engine v1.0.0 — visual day/night and local environment signals. */
(function(root){"use strict";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
class NUEarthEngine{
 constructor(){this.time=null;this.unsubscribe=null;this.running=false;this.budget=0;this.daylight=0.5;this.season="unknown";}
 start(ctx){const time=root.NUTimeEngine; if(time){this.unsubscribe=time.onChange(t=>this.update(t));this.update(time.last||time.now());}this.running=true;return this.getStatus();}
 update(t){if(!t)return;const h=t.hour+t.minute/60+t.second/3600;this.daylight=clamp(Math.sin((h-6)*Math.PI/12)*.5+.5,0,1);const rootEl=root.document&&root.document.querySelector("#nu-scene-experience");if(rootEl){rootEl.style.setProperty("--nu-daylight",this.daylight.toFixed(3));rootEl.dataset.dayphase=h<5||h>=20?"night":h<7||h>=17?"dusk":"day";}this.time=t;}
 setBudget(v){this.budget=clamp(Number(v)||0,0,1);}
 getStatus(){return{running:this.running,budget:this.budget,daylight:this.daylight,phase:this.time?(this.time.hour<5||this.time.hour>=20?"night":this.time.hour<7||this.time.hour>=17?"dusk":"day"):"unknown"};}
 stop(){if(this.unsubscribe)this.unsubscribe();this.unsubscribe=null;this.running=false;}
}
root.NUEarthEngine=root.NUEarthEngine||new NUEarthEngine();
})(typeof window!=="undefined"?window:globalThis);
