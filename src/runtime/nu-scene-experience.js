/* N.U Scene Experience Controller v1.2.0
 * Central-hub-managed camera presentation and render governor.
 * Visual prototype: no duplicate calibration or engine manager.
 */
(function(root){"use strict";
const MODES=["first","third","top","focus-first","focus-third","cinematic","study"];
const LABELS={first:"اول‌شخص",third:"سوم‌شخص",top:"نمای بالا · ۷۹°","focus-first":"فوکوس اول‌شخص","focus-third":"فوکوس سوم‌شخص",cinematic:"سینماتیک",study:"مطالعه"};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
class NUSceneExperience{
 constructor(){this.mode="first";this.budget=0;this.distance=1;this.root=null;this.listeners=[];this.panX=0;this.panY=0;this.targetX=0;this.targetY=0;this.frame=0;this.lastFrame=0;this.paused=false;this.hidden=false;this.manager=null;this.hub=null;this.network="unknown";this.raf=0;this.transitionTimer=0;this.pauseTimer=0;this.reducedMotion=false;this.stats={fps:0,frames:0};}
 start(ctx){this.manager=ctx&&ctx.manager||root.NUResourceManager;this.hub=ctx&&ctx.hub||root.NUEngineHub;this.mount();this.apply();this.startCameraLoop();return this.getStatus();}
 setBudget(v){this.budget=clamp(Number(v)||0,0,1);this.applyQuality();}
 mount(){if(this.root)return;const d=root.document;this.root=d.createElement("main");this.root.id="nu-scene-experience";this.root.innerHTML=`<div class="nu-world" aria-label="پیش‌نمایش تعاملی جهان N.U">
 <div class="nu-world-stars"></div><div class="nu-world-nebula"></div><div class="nu-world-moon"></div>
 <div class="nu-world-ridge nu-ridge-far"></div><div class="nu-world-ridge nu-ridge-mid"></div><div class="nu-world-ground"></div>
 <div class="nu-world-character" aria-hidden="true"><i></i><b></b><span></span></div>
 <div class="nu-world-focus"></div><div class="nu-world-vignette"></div>
 </div><section class="nu-scene-panel" aria-label="کنترل دوربین">
 <header><strong>N.U · WORLD VIEW</strong><span data-state>LIVE</span></header>
 <nav class="nu-view-buttons">
 <button data-mode="first">اول‌شخص</button><button data-mode="third">سوم‌شخص</button><button data-mode="top">نمای بالا ۷۹°</button>
 <button data-mode="focus-first">فوکوس اول‌شخص</button><button data-mode="focus-third">فوکوس سوم‌شخص</button><button data-mode="cinematic">سینماتیک</button><button data-mode="study">مطالعه</button>
 </nav><div class="nu-scene-readout"><span data-mode-label>اول‌شخص</span><span data-distance>فاصله دید: ۱۰۰٪</span><span data-quality>سهمیه: —</span></div>
 <label class="nu-distance-control">فاصله رندر <input data-distance-input type="range" min="15" max="100" value="100"></label>
 <footer><span>حرکت دوربین: نزدیک لبه‌های تصویر</span><span data-network>شبکه: —</span></footer>
 </section>`;
 d.body.appendChild(this.root);
 this.root.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>this.setMode(b.dataset.mode)));
 this.root.querySelector("[data-distance-input]").addEventListener("input",e=>{this.distance=Number(e.target.value)/100;this.applyQuality();});
 const pointer=e=>{if(this.mode==="study"||this.hidden)return;const w=root.innerWidth,h=root.innerHeight,edge=Math.max(36,Math.min(96,w*.075));const zone=(v,size)=>v<edge?-(1-v/edge):v>size-edge?(v-(size-edge))/edge:0;this.targetX=clamp(zone(e.clientX,w),-1,1);this.targetY=clamp(zone(e.clientY,h),-1,1);};
 const leave=()=>{this.targetX=0;this.targetY=0;};
 d.addEventListener("pointermove",pointer);d.addEventListener("pointerleave",leave);this.listeners.push(()=>d.removeEventListener("pointermove",pointer),()=>d.removeEventListener("pointerleave",leave));
 const visibility=()=>{this.hidden=!!d.hidden;this.setPaused(this.hidden);};d.addEventListener("visibilitychange",visibility);this.listeners.push(()=>d.removeEventListener("visibilitychange",visibility));
 if(this.manager){this.listeners.push(this.manager.on("network",e=>{this.network=e.tier||"unknown";this.applyNetwork();}));this.listeners.push(this.manager.on("budget",()=>this.applyQuality()));}
 if(root.matchMedia){const mq=root.matchMedia("(prefers-reduced-motion: reduce)");this.reducedMotion=mq.matches;const fn=()=>{this.reducedMotion=mq.matches;if(this.reducedMotion){this.targetX=this.targetY=0;} };if(mq.addEventListener){mq.addEventListener("change",fn);this.listeners.push(()=>mq.removeEventListener("change",fn));}}
 }
 startCameraLoop(){if(this.raf||!root.requestAnimationFrame||this.paused||this.hidden)return;const tick=()=>{this.raf=0;if(!this.root||this.paused||this.hidden)return;const rate=this.reducedMotion?1:.075;this.panX+=(this.targetX-this.panX)*rate;this.panY+=(this.targetY-this.panY)*rate;this.root.style.setProperty("--nu-pan-x",this.panX.toFixed(3));this.root.style.setProperty("--nu-pan-y",this.panY.toFixed(3));if(Math.abs(this.targetX-this.panX)>.002||Math.abs(this.targetY-this.panY)>.002||this.mode!=="study")this.raf=root.requestAnimationFrame(tick);};this.raf=root.requestAnimationFrame(tick);}
 setMode(mode){if(!MODES.includes(mode)||!this.root)return false;if(mode===this.mode)return true;this.clearTimers();this.root.classList.add("nu-transitioning");this.root.classList.remove("nu-motion-running");this.targetX=this.targetY=0;this.pauseTimer=root.setTimeout(()=>{this.paused=true;this.root.classList.add("nu-render-paused");this.mode=mode;this.apply();this.root.classList.remove("nu-transitioning");this.root.classList.add("nu-motion-running");this.transitionTimer=root.setTimeout(()=>{this.paused=mode==="study"||this.hidden;this.root.classList.toggle("nu-render-paused",this.paused);this.root.classList.remove("nu-motion-running");},520);},260);return true;}
 clearTimers(){if(this.pauseTimer)root.clearTimeout(this.pauseTimer);if(this.transitionTimer)root.clearTimeout(this.transitionTimer);this.pauseTimer=this.transitionTimer=0;}
 setPaused(value){if(!this.root)return;const next=!!value||this.mode==="study";if(next===this.paused)return;this.clearTimers();this.root.classList.add("nu-motion-running");if(next){this.root.classList.add("nu-slowing");this.pauseTimer=root.setTimeout(()=>{if(!this.root)return;this.paused=true;if(this.raf&&root.cancelAnimationFrame)root.cancelAnimationFrame(this.raf);this.raf=0;this.root.classList.add("nu-render-paused");this.root.classList.remove("nu-slowing","nu-motion-running");},420);}else{this.root.classList.add("nu-resuming");this.root.classList.remove("nu-render-paused");this.transitionTimer=root.setTimeout(()=>{if(this.root){this.paused=false;this.root.classList.remove("nu-resuming","nu-motion-running");this.startCameraLoop();}},520);}}
 apply(){if(!this.root)return;root.document.body.classList.toggle("nu-study-mode",this.mode==="study");this.root.dataset.mode=this.mode;this.root.querySelector("[data-mode-label]").textContent=LABELS[this.mode];this.root.querySelector("[data-state]").textContent=this.mode==="study"?"مطالعه · رندر متوقف":"LIVE";this.root.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===this.mode)));this.paused=this.mode==="study"||this.hidden;this.root.classList.toggle("nu-render-paused",this.paused);this.applyQuality();this.applyNetwork();}
 applyQuality(){if(!this.root)return;const q=clamp(Math.min(this.distance,this.budget?this.budget/.12:0.25),.15,1);this.root.style.setProperty("--nu-render-distance",String(q));this.root.style.setProperty("--nu-detail-blur",((1-q)*4).toFixed(2)+"px");this.root.querySelector("[data-distance]").textContent="فاصله دید: "+Math.round(q*100)+"٪";this.root.querySelector("[data-quality]").textContent="سهمیه: "+(this.budget?Math.round(this.budget*100)+"٪":"در انتظار کالیبراسیون");const input=this.root.querySelector("[data-distance-input]");input.value=String(Math.round(this.distance*100));}
 applyNetwork(){if(!this.root)return;this.root.querySelector("[data-network]").textContent="شبکه: "+this.network;}
 getStatus(){return{id:"scene-experience",mode:this.mode,distance:this.distance,paused:this.paused,budget:this.budget,network:this.network,pan:{x:this.panX,y:this.panY}};}
 stop(){this.clearTimers();if(this.raf&&root.cancelAnimationFrame)root.cancelAnimationFrame(this.raf);this.raf=0;this.listeners.forEach(fn=>fn());this.listeners=[];root.document.body.classList.remove("nu-study-mode");if(this.root)this.root.remove();this.root=null;this.paused=false;}
}
root.NUSceneExperienceClass=NUSceneExperience;root.NUSceneExperience=root.NUSceneExperience||new NUSceneExperience();
})(typeof window!=="undefined"?window:globalThis);
