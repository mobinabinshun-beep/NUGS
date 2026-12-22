/* N.U Audio Engine v1.0.0 — lazy Web Audio adapter; context starts on user gesture. */
(function(root){"use strict";
class NUAudioEngine{
 constructor(){this.context=null;this.master=null;this.budget=0;this.muted=false;this.state="idle";}
 start(){this.state="ready";return this.getStatus();}
 setBudget(v){this.budget=Number(v)||0;}
 async unlock(){const C=root.AudioContext||root.webkitAudioContext;if(!C)throw new Error("Web Audio API unavailable.");if(!this.context){this.context=new C();this.master=this.context.createGain();this.master.connect(this.context.destination);}if(this.context.state==="suspended")await this.context.resume();this.state=this.context.state;return this.context;}
 setMuted(value){this.muted=!!value;if(this.master)this.master.gain.value=this.muted?0:1;}
 getContext(){return this.context;}
 getMasterGain(){return this.master;}
 getStatus(){return {id:"audio",state:this.state,available:!!(root.AudioContext||root.webkitAudioContext),unlocked:!!this.context,muted:this.muted,budget:this.budget};}
 async stop(){if(this.context){await this.context.close();this.context=null;this.master=null;}this.state="stopped";}
}
root.NUAudioEngineClass=NUAudioEngine;root.NUAudioEngine=root.NUAudioEngine||new NUAudioEngine();
})(typeof window!=="undefined"?window:globalThis);
