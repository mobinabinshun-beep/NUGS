/* N.U Speed Engine v1.0.0
 * Shared pacing envelope for visual and audio work.
 * This is a scheduler allowance, not a second hardware/resource pool.
 */
(function(root){"use strict";
const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):min));
class NUSpeedEngine{
 constructor(options={}){this.options=Object.assign({frameBudgetMs:16.667,visualShare:.5,audioShare:.5},options);this.capacity=1;this.pressure=0;this.started=false;this.last={visualMs:0,audioMs:0};}
 start(){this.started=true;this.publish("start");return this.getStatus();}
 setBudget(value){this.capacity=clamp(value,0,1);this.publish("budget");return this.getAllocation();}
 setPressure(value){this.pressure=clamp(value,0,1);this.publish("pressure");return this.getAllocation();}
 getAllocation(){const usable=this.capacity*(1-Math.min(.35,Math.max(0,this.pressure-.6)*.875));const frameMs=this.options.frameBudgetMs*usable;return{capacity:this.capacity,pressure:this.pressure,usable,visual:{share:this.options.visualShare,budget:usable*this.options.visualShare,frameMs:frameMs*this.options.visualShare},audio:{share:this.options.audioShare,budget:usable*this.options.audioShare,frameMs:frameMs*this.options.audioShare},frameBudgetMs:frameMs};}
 publish(reason){const detail={reason,allocation:this.getAllocation()};if(root.dispatchEvent&&typeof root.CustomEvent==="function")root.dispatchEvent(new root.CustomEvent("nu:speed-allocation",{detail}));return detail;}
 getStatus(){return{id:"speed",version:"1.0.0",started:this.started,policy:"shared-pacing-envelope",allocation:this.getAllocation(),last:this.last,limitation:"Scheduler allowances are published; actual task slicing requires renderer/audio queue adapters."};}
 stop(){this.started=false;this.publish("stop");}
}
root.NUSpeedEngineClass=NUSpeedEngine;root.NUSpeedEngine=root.NUSpeedEngine||new NUSpeedEngine();
})(typeof window!=="undefined"?window:globalThis);
