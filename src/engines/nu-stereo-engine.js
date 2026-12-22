/* N.U Stereo Output Engine v1.0.0 — output-mode contract; scene renderer supplies eye renders. */
(function(root){"use strict";
class NUStereoEngine{
 constructor(){this.mode="mono";this.budget=0;this.renderer=null;this.status="ready";}
 start(){return this.getStatus();}
 setBudget(v){this.budget=Number(v)||0;}
 attachRenderer(renderer){if(!renderer||typeof renderer.renderEye!=="function")throw new TypeError("Renderer must implement renderEye(camera, eye).");this.renderer=renderer;return true;}
 setMode(mode){if(!["mono","stereo","anaglyph"].includes(mode))throw new RangeError("Mode must be mono, stereo or anaglyph.");this.mode=mode;return this.getStatus();}
 async renderFrame(camera,frame){if(!this.renderer)throw new Error("No 3D renderer is attached.");if(this.mode==="mono")return this.renderer.renderEye(camera,"none",frame);const left=await this.renderer.renderEye(camera,"left",frame);const right=await this.renderer.renderEye(camera,"right",frame);if(this.mode==="stereo")return {mode:"stereo",left,right};return {mode:"anaglyph",left,right,composite:"anaglyph"};}
 getStatus(){return {id:"stereo",mode:this.mode,rendererAttached:!!this.renderer,budget:this.budget};}
 stop(){this.renderer=null;this.mode="mono";}
}
root.NUStereoEngineClass=NUStereoEngine;root.NUStereoEngine=root.NUStereoEngine||new NUStereoEngine();
})(typeof window!=="undefined"?window:globalThis);
