/* N.U Graphics Engine v1.0.0 — renderer capability and quality policy adapter. */
(function(root){"use strict";
class NUGraphicsEngine{
 constructor(){this.budget=0;this.quality=1;this.renderer=null;this.capabilities=null;this.onQuality=null;}
 start(){this.capabilities=this.detect();this.updateQuality();return this.getStatus();}
 detect(){let gl=null;try{const c=root.document&&root.document.createElement("canvas");gl=c&&(c.getContext("webgl2")||c.getContext("webgl"));}catch(_){}return {webgl:!!gl,webgl2:!!(gl&&typeof WebGL2RenderingContext!=="undefined"&&gl instanceof WebGL2RenderingContext),maxTextureSize:gl?gl.getParameter(gl.MAX_TEXTURE_SIZE):0,renderer:gl?(gl.getParameter(gl.RENDERER)||"unknown"):"none"};}
 setBudget(v){this.budget=Math.max(0,Number(v)||0);this.updateQuality();}
 attachRenderer(renderer,callback){this.renderer=renderer;this.onQuality=typeof callback==="function"?callback:null;this.updateQuality();}
 updateQuality(){const next=Math.max(0.25,Math.min(1,this.budget/0.12));if(next!==this.quality){this.quality=next;if(this.onQuality)this.onQuality(next);if(this.renderer&&typeof this.renderer.setQualityScale==="function")this.renderer.setQualityScale(next);}}
 getStatus(){return {id:"graphics",budget:this.budget,qualityScale:this.quality,capabilities:this.capabilities,rendererAttached:!!this.renderer};}
 stop(){this.renderer=null;this.onQuality=null;}
}
root.NUGraphicsEngineClass=NUGraphicsEngine;root.NUGraphicsEngine=root.NUGraphicsEngine||new NUGraphicsEngine();
})(typeof window!=="undefined"?window:globalThis);
