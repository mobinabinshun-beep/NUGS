/* N.U World Time & Calendar Engine v1.1.0
 * Local-first clock with drift-corrected scheduling and visibility-aware lifecycle.
 * Device-local civil time is authoritative; this is not a network-synchronized clock.
 */
(function(root){
  "use strict";
  const SECOND=1000;
  class NUTimeEngine{
    constructor(){
      this.listeners=new Set();this.timer=0;this.running=false;this.last=null;
      this.nextAt=0;this.tickCount=0;this.errorCount=0;this.visibilityHandler=()=>this.handleVisibility();
    }
    onChange(fn){
      if(typeof fn!=="function")return()=>{};
      this.listeners.add(fn);return()=>this.listeners.delete(fn);
    }
    now(){
      const d=new Date(),tz=Intl.DateTimeFormat().resolvedOptions().timeZone||"local";
      return{
        timestamp:d.getTime(),iso:d.toISOString(),year:d.getFullYear(),month:d.getMonth()+1,
        day:d.getDate(),hour:d.getHours(),minute:d.getMinutes(),second:d.getSeconds(),
        millisecond:d.getMilliseconds(),weekday:d.getDay(),dayOfYear:Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,1))/86400000)+1,
        timezone:tz,timezoneOffsetMinutes:-d.getTimezoneOffset()
      };
    }
    emitError(error){
      this.errorCount++;
      if(root.dispatchEvent&&typeof root.CustomEvent==="function"){
        root.dispatchEvent(new root.CustomEvent("nu:engine-error",{detail:{engine:"world-time",message:String(error)}}));
      }
    }
    tick(){
      const value=this.now();this.last=value;this.tickCount++;
      for(const fn of Array.from(this.listeners)){try{fn(value);}catch(error){this.emitError(error);}}
      if(root.dispatchEvent&&typeof root.CustomEvent==="function"){
        root.dispatchEvent(new root.CustomEvent("nu:time",{detail:value}));
      }
      return value;
    }
    schedule(){
      if(!this.running||this.timer|| (root.document&&root.document.hidden))return;
      const now=Date.now();
      if(!this.nextAt||this.nextAt<=now-SECOND)this.nextAt=(Math.floor(now/SECOND)+1)*SECOND;
      const delay=Math.max(16,this.nextAt-now);
      this.timer=root.setTimeout(()=>{
        this.timer=0;if(!this.running)return;
        this.tick();this.nextAt+=SECOND;
        if(this.nextAt<Date.now()-SECOND)this.nextAt=(Math.floor(Date.now()/SECOND)+1)*SECOND;
        this.schedule();
      },delay);
    }
    handleVisibility(){
      if(!this.running)return;
      if(root.document&&root.document.hidden){if(this.timer)root.clearTimeout(this.timer);this.timer=0;return;}
      this.nextAt=0;this.tick();this.schedule();
    }
    start(){
      if(this.running)return this.last||this.tick();
      this.running=true;
      if(root.document&&root.document.addEventListener)root.document.addEventListener("visibilitychange",this.visibilityHandler);
      this.tick();this.nextAt=(Math.floor(Date.now()/SECOND)+1)*SECOND;this.schedule();
      return this.last;
    }
    stop(){
      if(this.timer)root.clearTimeout(this.timer);this.timer=0;this.running=false;this.nextAt=0;
      if(root.document&&root.document.removeEventListener)root.document.removeEventListener("visibilitychange",this.visibilityHandler);
    }
    getStatus(){
      return{running:this.running,now:this.last||this.now(),source:"device-local-clock",scheduler:"aligned-timeout",ticks:this.tickCount,listenerErrors:this.errorCount};
    }
  }
  root.NUTimeEngine=root.NUTimeEngine||new NUTimeEngine();
  root.NUTimeEngineClass=NUTimeEngine;
})(typeof window!=="undefined"?window:globalThis);
