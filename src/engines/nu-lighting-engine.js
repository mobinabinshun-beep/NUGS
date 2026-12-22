/* N.U Lighting Engine v1.0.0
 * Renderer-agnostic lighting scene, photometric data, light selection and shadow scheduling.
 * No DOM, WebGL, WebGPU, network, or third-party dependency. A host renderer is injected.
 */
(function(root){"use strict";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=(v,d=0)=>Number.isFinite(Number(v))?Number(v):d;
const vec=(v,d)=>({x:finite(v&&v.x,d.x),y:finite(v&&v.y,d.y),z:finite(v&&v.z,d.z)});
const clone=v=>JSON.parse(JSON.stringify(v));
const TYPES=new Set(["directional","point","spot","hemisphere","area"]);
const DEFAULTS={enabled:true,type:"point",position:{x:0,y:0,z:0},direction:{x:0,y:-1,z:0},color:{r:1,g:1,b:1},intensity:1,range:10,decay:2,innerCone:0.35,outerCone:0.7,width:1,height:1,priority:0,layerMask:0xffffffff,castShadow:false,shadow:{resolution:512,bias:0.001,normalBias:0.02,softness:1},channels:["world"]};
class NULight{
 constructor(id,spec={}){if(!id)throw new TypeError("Light id required");this.id=String(id);this.update(spec);}
 update(spec={}){const s=Object.assign({},DEFAULTS,spec);if(!TYPES.has(s.type))throw new RangeError("Unsupported light type: "+s.type);this.type=s.type;this.enabled=s.enabled!==false;this.position=vec(s.position,DEFAULTS.position);this.direction=vec(s.direction,DEFAULTS.direction);this.color={r:clamp(finite(s.color&&s.color.r,1),0,1),g:clamp(finite(s.color&&s.color.g,1),0,1),b:clamp(finite(s.color&&s.color.b,1),0,1)};this.intensity=Math.max(0,finite(s.intensity,1));this.range=Math.max(0.001,finite(s.range,10));this.decay=Math.max(0,finite(s.decay,2));this.innerCone=clamp(finite(s.innerCone,.35),0,Math.PI/2);this.outerCone=clamp(finite(s.outerCone,.7),this.innerCone,Math.PI/2);this.width=Math.max(.001,finite(s.width,1));this.height=Math.max(.001,finite(s.height,1));this.priority=finite(s.priority,0);this.layerMask=finite(s.layerMask,0xffffffff)>>>0;this.castShadow=!!s.castShadow;this.shadow=Object.assign({},DEFAULTS.shadow,s.shadow||{});this.channels=Array.isArray(s.channels)?s.channels.slice():["world"];this.version=(this.version||0)+1;return this;}
 snapshot(){return {id:this.id,type:this.type,enabled:this.enabled,position:this.position,direction:this.direction,color:this.color,intensity:this.intensity,range:this.range,decay:this.decay,innerCone:this.innerCone,outerCone:this.outerCone,width:this.width,height:this.height,priority:this.priority,layerMask:this.layerMask,castShadow:this.castShadow,shadow:this.shadow,channels:this.channels,version:this.version};}
}
class NULightingEngine{
 constructor(options={}){this.options=Object.assign({maxLights:256,maxShadowedLights:8,maxDirectionalLights:4,shadowBudget:8,ambient:{r:.025,g:.025,b:.025},exposure:1},options);this.lights=new Map();this.renderer=null;this.budget=0;this.running=false;this.frame=0;this.shadowAssignments=new Map();this.events=new Map();this.stats={active:0,selected:0,shadowed:0,dropped:0};}
 on(name,fn){if(!this.events.has(name))this.events.set(name,new Set());this.events.get(name).add(fn);return()=>this.events.get(name).delete(fn);}
 emit(name,data){for(const fn of this.events.get(name)||[])try{fn(data);}catch(_){}}
 start(){this.running=true;return this.getStatus();}
 setBudget(v){this.budget=Math.max(0,finite(v));}
 attachRenderer(renderer){const required=["beginLighting","applyLighting","endLighting"];for(const m of required)if(!renderer||typeof renderer[m]!=="function")throw new TypeError("Lighting backend must implement "+required.join(", "));this.renderer=renderer;this.emit("renderer-attached",{});return true;}
 detachRenderer(){this.renderer=null;this.shadowAssignments.clear();}
 addLight(id,spec){if(this.lights.size>=this.options.maxLights&&!this.lights.has(id))throw new RangeError("Maximum light count reached");const l=new NULight(id,spec);this.lights.set(l.id,l);this.emit("light-added",l.snapshot());return l;}
 updateLight(id,spec){const l=this.lights.get(String(id));if(!l)throw new Error("Unknown light: "+id);l.update(spec);this.emit("light-updated",l.snapshot());return l;}
 removeLight(id){const ok=this.lights.delete(String(id));this.shadowAssignments.delete(String(id));if(ok)this.emit("light-removed",{id:String(id)});return ok;}
 getLight(id){const l=this.lights.get(String(id));return l?l.snapshot():null;}
 setAmbient(color){this.options.ambient={r:clamp(finite(color.r),0,1),g:clamp(finite(color.g),0,1),b:clamp(finite(color.b),0,1)};}
 setExposure(value){this.options.exposure=clamp(finite(value,1),0,16);}
 _distanceSq(a,b){const x=a.x-b.x,y=a.y-b.y,z=a.z-b.z;return x*x+y*y+z*z;}
 _score(l,camera){if(l.type==="directional"||l.type==="hemisphere")return 1e12+l.priority*1e6;const d=camera?this._distanceSq(l.position,camera):0;const range2=l.range*l.range;return (l.priority*1e6)+(l.intensity/(1+d/Math.max(1,range2)))*1e3;}
 select(camera,layerMask=0xffffffff){const active=[...this.lights.values()].filter(l=>l.enabled&&(l.layerMask&layerMask)!==0);active.sort((a,b)=>this._score(b,camera)-this._score(a,camera));const selected=active.slice(0,Math.max(1,Math.floor(this.options.maxLights*(.25+.75*clamp(this.budget/.12,0,1)))));let dirs=0;const bounded=selected.filter(l=>l.type!=="directional"||(dirs++<this.options.maxDirectionalLights));const shadows=bounded.filter(l=>l.castShadow).sort((a,b)=>this._score(b,camera)-this._score(a,camera)).slice(0,Math.min(this.options.maxShadowedLights,this.options.shadowBudget));this.shadowAssignments=new Map(shadows.map((l,i)=>[l.id,{slot:i,resolution:Math.min(4096,Math.max(128,Math.pow(2,Math.round(Math.log2(l.shadow.resolution||512)))))}]));this.stats={active:active.length,selected:bounded.length,shadowed:shadows.length,dropped:Math.max(0,active.length-bounded.length)};return {ambient:this.options.ambient,exposure:this.options.exposure,lights:bounded.map(l=>l.snapshot()),shadows:Array.from(this.shadowAssignments,([id,v])=>({id,...v}))};}
 evaluatePoint(light,point){const l=typeof light==="string"?this.lights.get(light):light;if(!l)return 0;const d2=this._distanceSq(l.position,point);if(d2>=l.range*l.range)return 0;const d=Math.sqrt(d2);const falloff=Math.pow(Math.max(0,1-Math.pow(d/l.range,4)),2)/(Math.pow(Math.max(d,.01),l.decay));return l.intensity*falloff;}
 render(camera,context={}){if(!this.running)throw new Error("Lighting engine is not running");const packet=this.select(camera,context.layerMask);this.frame++;if(this.renderer){this.renderer.beginLighting({frame:this.frame,camera,ambient:packet.ambient,exposure:packet.exposure,stats:this.stats});this.renderer.applyLighting(packet.lights,packet.shadows,context);this.renderer.endLighting();}this.emit("frame",{frame:this.frame,stats:this.stats});return packet;}
 getStatus(){return {id:"lighting",state:this.running?"running":"stopped",budget:this.budget,rendererAttached:!!this.renderer,lightCount:this.lights.size,frame:this.frame,stats:this.stats,shadowAssignments:this.shadowAssignments.size};}
 stop(){this.running=false;this.detachRenderer();}
}
root.NULightClass=NULight;root.NULightingEngineClass=NULightingEngine;root.NULightingEngine=root.NULightingEngine||new NULightingEngine();
})(typeof globalThis!=="undefined"?globalThis:this);
