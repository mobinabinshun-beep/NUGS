/* N.U World Time & Calendar Engine v1.0.0 — local-first, no network dependency. */
(function(root){"use strict";
class NUTimeEngine{
 constructor(){this.listeners=new Set();this.timer=0;this.running=false;this.last=null;}
 onChange(fn){this.listeners.add(fn);return()=>this.listeners.delete(fn);}
 now(){const d=new Date();return{timestamp:d.getTime(),iso:d.toISOString(),year:d.getFullYear(),month:d.getMonth()+1,day:d.getDate(),hour:d.getHours(),minute:d.getMinutes(),second:d.getSeconds(),weekday:d.getDay(),timezone:Intl.DateTimeFormat().resolvedOptions().timeZone||"local"};}
 tick(){this.last=this.now();this.listeners.forEach(fn=>{try{fn(this.last);}catch(e){}});if(root.dispatchEvent&&root.CustomEvent)root.dispatchEvent(new CustomEvent("nu:time",{detail:this.last}));return this.last;}
 start(){if(this.running)return this.last;this.running=true;this.tick();this.timer=root.setInterval(()=>this.tick(),1000);return this.last;}
 stop(){if(this.timer)root.clearInterval(this.timer);this.timer=0;this.running=false;}
 getStatus(){return{running:this.running,now:this.last||this.now(),source:"device-local-clock"};}
}
root.NUTimeEngine=root.NUTimeEngine||new NUTimeEngine();
})(typeof window!=="undefined"?window:globalThis);
