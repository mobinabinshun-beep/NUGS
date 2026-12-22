/* N.U Scene Experience Controller v1.0.0
 * First/third-person, focus, cinematic and study presentation.
 * Presentation-only prototype; simulation state remains independent.
 */
(function(root){"use strict";
const MODES=["first","third","focus-first","focus-third","cinematic","study"];
class NUSceneExperience{
 constructor(){this.mode="first";this.focusBase="first";this.budget=0;this.distance=1;this.root=null;this.timer=0;this.pauseTimer=0;this.paused=false;this.motion=1;this.listeners=[];}
 start(ctx){this.manager=ctx&&ctx.manager;this.hub=ctx&&ctx.hub;this.mount();this.apply();return this.getStatus();}
 setBudget(v){this.budget=Math.max(0,Number(v)||0);this.distance=Math.max(.15,Math.min(1,this.budget/.12));this.applyQuality();}
 mount(){if(this.root)return;const d=root.document;this.root=d.createElement("main");this.root.id="nu-scene-experience";this.root.innerHTML=`
 <div class="nu-world" aria-label="N.U interactive world preview">
  <div class="nu-world-stars"></div><div class="nu-world-moon"></div><div class="nu-world-ridge nu-ridge-far"></div><div class="nu-world-ridge nu-ridge-mid"></div><div class="nu-world-ground"></div>
  <div class="nu-world-character" aria-hidden="true"><i></i><b></b></div>
  <div class="nu-world-focus"></div><div class="nu-world-vignette"></div>
 </div>
 <section class="nu-scene-panel" aria-label="View controls">
  <header><strong>N.U · WORLD VIEW</strong><span data-state>LIVE</span></header>
  <nav class="nu-view-buttons">
   <button data-mode="first">اول‌شخص</button><button data-mode="third">سوم‌شخص</button>
   <button data-mode="focus-first">فوکوس اول‌شخص</button><button data-mode="focus-third">فوکوس سوم‌شخص</button>
   <button data-mode="cinematic">سینماتیک</button><button data-mode="study">مطالعه</button>
  </nav>
  <div class="nu-scene-readout"><span data-mode-label>اول‌شخص</span><span data-distance>رندر دور: 100%</span><span data-quality>کیفیت: —</span></div>
  <label class="nu-distance-control">فاصله دید <input data-distance-input type="range" min="15" max="100" value="100"></label>
  <footer><span>حرکت: نرم‌سازی‌شده</span><span data-network>شبکه: —</span></footer>
 </section>`;
 d.body.appendChild(this.root);
 this.root.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>this.setMode(b.dataset.mode)));
 this.root.querySelector("[data-distance-input]").addEventListener("input",e=>{this.distance=Number(e.target.value)/100;this.applyQuality();});
 const visibility=()=>this.setPaused(!!d.hidden);d.addEventListener("visibilitychange",visibility);this.listeners.push(()=>d.removeEventListener("visibilitychange",visibility));
 if(this.manager){this.listeners.push(this.manager.on("network",e=>{this.root.querySelector("[data-network]").textContent="شبکه: "+e.tier;this.applyQuality();}));}
 }
 setMode(mode){if(!MODES.includes(mode))return false;if(mode==="focus-first")this.focusBase="first";if(mode==="focus-third")this.focusBase="third";this.transition(()=>{this.mode=mode;this.apply();});return true;}
 transition(done){if(this.timer)root.clearTimeout(this.timer);if(this.pauseTimer)root.clearTimeout(this.pauseTimer);this.root.classList.add("nu-transitioning");this.root.classList.remove("nu-motion-running");this.pauseTimer=root.setTimeout(()=>{this.paused=true;this.root.classList.add("nu-render-paused");done();this.root.classList.remove("nu-transitioning");this.root.classList.add("nu-motion-running");this.timer=root.setTimeout(()=>{this.paused=false;this.root.classList.remove("nu-render-paused","nu-motion-running");},650);},420);}
 setPaused(value){if(value){this.paused=true;this.root.classList.add("nu-render-paused");}else{this.root.classList.remove("nu-render-paused");this.root.classList.add("nu-motion-running");root.setTimeout(()=>this.root.classList.remove("nu-motion-running"),650);this.paused=false;}}
 apply(){if(!this.root)return;this.root.dataset.mode=this.mode;this.root.querySelector("[data-mode-label]").textContent=({first:"اول‌شخص",third:"سوم‌شخص", "focus-first":"فوکوس اول‌شخص","focus-third":"فوکوس سوم‌شخص",cinematic:"سینماتیک",study:"مطالعه"})[this.mode];this.root.querySelector("[data-state]").textContent=this.mode==="study"?"STUDY / PAUSED":"LIVE";this.root.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===this.mode)));this.applyQuality();}
 applyQuality(){if(!this.root)return;const p=this.manager&&this.manager.getProfile();const q=Math.max(.15,Math.min(1,this.distance,this.budget/.12||.25));this.root.style.setProperty("--nu-render-distance",String(q));this.root.querySelector("[data-distance]").textContent="رندر دور: "+Math.round(q*100)+"%";this.root.querySelector("[data-quality]").textContent="کیفیت: "+(p?Math.round(p.capacity*100)+"%":"—");this.root.querySelector("[data-distance-input]").value=String(Math.round(this.distance*100));}
 getStatus(){return {id:"scene-experience",mode:this.mode,distance:this.distance,paused:this.paused,budget:this.budget};}
 stop(){if(this.timer)root.clearTimeout(this.timer);if(this.pauseTimer)root.clearTimeout(this.pauseTimer);this.listeners.forEach(fn=>fn());this.listeners=[];if(this.root)this.root.remove();this.root=null;}
}
root.NUSceneExperienceClass=NUSceneExperience;root.NUSceneExperience=root.NUSceneExperience||new NUSceneExperience();
})(typeof window!=="undefined"?window:globalThis);
