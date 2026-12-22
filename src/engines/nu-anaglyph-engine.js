/* N.U Anaglyph Engine v1.0.0 — red/cyan glasses compositing contract. */
(function(root){"use strict";
class NUAnaglyphEngine{
 constructor(){this.enabled=false;this.budget=0;this.renderer=null;this.mode="red-cyan";}
 start(){return this.getStatus();}
 setBudget(v){this.budget=Number(v)||0;}
 attachRenderer(renderer){if(!renderer||typeof renderer.compositeAnaglyph!=="function")throw new TypeError("Renderer must implement compositeAnaglyph(left,right,options).");this.renderer=renderer;}
 setMode(mode){if(!["red-cyan","red-blue","green-magenta"].includes(mode))throw new RangeError("Unsupported anaglyph filter.");this.mode=mode;}
 async compose(left,right,options){if(!this.renderer)throw new Error("No compositor attached.");this.enabled=true;return this.renderer.compositeAnaglyph(left,right,Object.assign({mode:this.mode},options||{}));}
 getStatus(){return {id:"anaglyph",enabled:this.enabled,mode:this.mode,rendererAttached:!!this.renderer,budget:this.budget};}
 stop(){this.enabled=false;this.renderer=null;}
}
root.NUAnaglyphEngineClass=NUAnaglyphEngine;root.NUAnaglyphEngine=root.NUAnaglyphEngine||new NUAnaglyphEngine();
})(typeof window!=="undefined"?window:globalThis);
