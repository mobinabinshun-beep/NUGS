/* N.U VR adapter v1.0.0 — WebXR capability/session lifecycle. */
(function(root){"use strict";
class NUVREngine{
 constructor(){this.session=null;this.supported=false;this.reason="not-checked";this.manager=null;this.listeners=[];this.state="idle";}
 async start(ctx){this.manager=ctx&&ctx.manager;const xr=root.navigator&&root.navigator.xr;if(!xr||!xr.isSessionSupported){this.reason="webxr-unavailable";this.state="unsupported";return this.getStatus();}try{this.supported=await xr.isSessionSupported("immersive-vr");this.reason=this.supported?"supported":"device-or-browser-unsupported";this.state=this.supported?"ready":"unsupported";}catch(e){this.reason=String(e);this.state="unsupported";}return this.getStatus();}
 /* Must be called directly from a user gesture (button/controller action). */
 async enter(options){if(!this.supported)throw new Error("Immersive VR is not supported by this browser/device.");if(!root.navigator.xr)throw new Error("WebXR unavailable.");this.state="requesting";this.session=await root.navigator.xr.requestSession("immersive-vr",options||{});this.session.addEventListener("end",()=>{this.session=null;this.state="ready";});this.state="active";return this.session;}
 async exit(){if(this.session)await this.session.end();this.session=null;this.state=this.supported?"ready":"unsupported";}
 setBudget(v){this.budget=Number(v)||0;}
 getStatus(){return {id:"vr",state:this.state,supported:this.supported,reason:this.reason,active:!!this.session};}
 async stop(){await this.exit();}
}
root.NUVREngineClass=NUVREngine;root.NUVREngine=root.NUVREngine||new NUVREngine();
})(typeof window!=="undefined"?window:globalThis);
