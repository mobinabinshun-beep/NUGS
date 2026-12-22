/* N.U Native Game Kernel — platform-neutral foundational systems.
 * No DOM, browser globals, network, CDN, or third-party runtime dependency.
 * Host adapters (web/native) are injected by the application shell.
 */
(function(root){"use strict";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const clone=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
class EventBus{constructor(){this.map=new Map();}on(type,fn){if(!this.map.has(type))this.map.set(type,new Set());this.map.get(type).add(fn);return()=>this.map.get(type).delete(fn);}emit(type,data){for(const fn of this.map.get(type)||[])fn(data);}}
class EntityWorld{
 constructor(){this.next=1;this.entities=new Map();this.components=new Map();this.events=new EventBus();}
 create(tags=[]){const id=this.next++;this.entities.set(id,{id,tags:new Set(tags),active:true});this.events.emit("entity:created",{id});return id;}
 destroy(id){if(!this.entities.has(id))return false;this.entities.delete(id);for(const store of this.components.values())store.delete(id);this.events.emit("entity:destroyed",{id});return true;}
 add(id,type,value){if(!this.entities.has(id))throw Error("Unknown entity "+id);if(!this.components.has(type))this.components.set(type,new Map());this.components.get(type).set(id,value);return value;}
 get(id,type){return this.components.get(type)?.get(id);}
 remove(id,type){return this.components.get(type)?.delete(id)||false;}
 query(...types){const ids=[];for(const [id,e] of this.entities){if(e.active&&types.every(t=>this.components.get(t)?.has(id)))ids.push(id);}return ids;}
 snapshot(){return {next:this.next,entities:Array.from(this.entities.values()).map(e=>({id:e.id,tags:[...e.tags],active:e.active})),components:Array.from(this.components.entries()).map(([type,store])=>[type,Array.from(store.entries())])};}
 restore(s){this.next=s.next;this.entities=new Map(s.entities.map(e=>[e.id,{...e,tags:new Set(e.tags)}]));this.components=new Map(s.components.map(([t,rows])=>[t,new Map(rows)]));}
}
class FixedSimulation{
 constructor(opts={}){this.stepHz=opts.stepHz||60;this.dt=1/this.stepHz;this.maxCatchUp=opts.maxCatchUp||5;this.acc=0;this.tick=0;this.systems=[];this.running=false;this.alpha=0;this.events=new EventBus();}
 addSystem(name,fn,priority=0){this.systems.push({name,fn,priority});this.systems.sort((a,b)=>a.priority-b.priority);return()=>{this.systems=this.systems.filter(s=>s.fn!==fn);};}
 advance(realSeconds){if(!this.running||!Number.isFinite(realSeconds)||realSeconds<0)return 0;this.acc+=Math.min(realSeconds,this.dt*this.maxCatchUp);let n=0;while(this.acc>=this.dt&&n<this.maxCatchUp){for(const s of this.systems)s.fn(this.dt,this.tick);this.acc-=this.dt;this.tick++;n++;}this.alpha=this.acc/this.dt;return n;}
 start(){this.running=true;}pause(){this.running=false;}getStatus(){return {stepHz:this.stepHz,tick:this.tick,alpha:this.alpha,running:this.running,systems:this.systems.map(s=>s.name)};}
}
class PhysicsSystem{
 constructor(opts={}){this.gravity=opts.gravity??-9.81;this.iterations=opts.iterations||1;this.motionScale=1;this.motionScaleTarget=1;}
 setMotionScale(value){this.motionScaleTarget=clamp(Number(value)||1,.65,1);return this.motionScaleTarget;}
 step(world,dt){
  if(!Number.isFinite(dt)||dt<=0)return;
  this.motionScale+=(this.motionScaleTarget-this.motionScale)*clamp(dt*4,0,1);
  for(const id of world.query("body","transform")){
   const b=world.get(id,"body"),t=world.get(id,"transform");
   if(b.kinematic||!Number.isFinite(b.mass)||b.mass<=0)continue;
   const gravityScale=Number.isFinite(b.gravityScale)?b.gravityScale:1;
   b.vy=(Number.isFinite(b.vy)?b.vy:0)+this.gravity*gravityScale*dt;
   const moveScale=b.motionControlled?this.motionScale:1;
   t.x=(Number.isFinite(t.x)?t.x:0)+(Number.isFinite(b.vx)?b.vx:0)*moveScale*dt;
   t.y=(Number.isFinite(t.y)?t.y:0)+b.vy*dt;
   t.z=(Number.isFinite(t.z)?t.z:0)+(Number.isFinite(b.vz)?b.vz:0)*moveScale*dt;
   if(b.bounds){const q=b.bounds;if(t.x<q.minX||t.x>q.maxX){t.x=clamp(t.x,q.minX,q.maxX);b.vx=-(b.vx||0)*(b.restitution||0);}if(t.y<q.minY||t.y>q.maxY){t.y=clamp(t.y,q.minY,q.maxY);b.vy=-(b.vy||0)*(b.restitution||0);}}
  }
 }
}
class GameplayRules{
 constructor(){this.rules=new Map();this.missions=new Map();this.events=new EventBus();this.score=0;this.inventory=new Map();this.flags=new Map();}
 addRule(id,fn){this.rules.set(id,fn);return()=>this.rules.delete(id);}
 dispatch(event){this.events.emit(event.type,event);for(const [id,fn] of this.rules){if(fn(event,this)===true)this.events.emit("rule:matched",{id,event});}}
 defineMission(id,spec){this.missions.set(id,{id,title:spec.title||id,description:spec.description||"",objectives:(spec.objectives||[]).map(o=>({...o,current:0,complete:false})),complete:false});}
 progress(missionId,objectiveId,amount=1){const m=this.missions.get(missionId);if(!m)return false;const o=m.objectives.find(x=>x.id===objectiveId);if(!o||o.complete)return false;o.current=Math.min(o.target??1,o.current+amount);o.complete=o.current>=(o.target??1);m.complete=m.objectives.every(x=>x.complete);this.events.emit("mission:progress",clone(m));return true;}
 addItem(id,count=1){this.inventory.set(id,(this.inventory.get(id)||0)+count);}
}
class BehaviorAI{
 constructor(){this.behaviors=new Map();}
 register(name,fn){this.behaviors.set(name,fn);}
 update(world,dt,context){for(const id of world.query("ai")){const ai=world.get(id,"ai"),fn=this.behaviors.get(ai.behavior);if(fn)fn({id,ai,world,dt,context});}}
}
class AnimationStateMachine{
 constructor(){this.clips=new Map();this.states=new Map();}
 addClip(id,clip){this.clips.set(id,{duration:clip.duration||0,loop:!!clip.loop,events:clip.events||[]});}
 play(entity,clipId,now=0){if(!this.clips.has(clipId))throw Error("Unknown animation "+clipId);this.states.set(entity,{clipId,time:0,startedAt:now,playing:true});}
 update(dt){for(const [id,s] of this.states){if(!s.playing)continue;const c=this.clips.get(s.clipId);s.time+=dt;if(c.loop&&c.duration>0)s.time%=c.duration;else if(s.time>=c.duration){s.time=c.duration;s.playing=false;}}}
 get(entity){return this.states.get(entity)||null;}
}
class CameraRig{
 constructor(){this.position={x:0,y:0,z:0};this.target={x:0,y:0,z:0};this.fov=70;this.near=.1;this.far=1000;this.mode="perspective";}
 lookAt(position,target){this.position={...position};this.target={...target};}
 setProjection({fov=this.fov,near=this.near,far=this.far,mode=this.mode}){if(near<=0||far<=near)throw Error("Invalid camera clipping planes");Object.assign(this,{fov,near,far,mode});}
 snapshot(){return clone({position:this.position,target:this.target,fov:this.fov,near:this.near,far:this.far,mode:this.mode});}
}
class AssetCatalog{
 constructor(){this.manifest=new Map();this.loaded=new Map();this.adapter=null;}
 define(id,entry){if(!entry||!entry.path||entry.path.includes("://"))throw Error("Assets must use local relative paths");this.manifest.set(id,{...entry});}
 setAdapter(adapter){this.adapter=adapter;}
 async load(id){const e=this.manifest.get(id);if(!e)throw Error("Unknown asset "+id);if(this.loaded.has(id))return this.loaded.get(id);if(!this.adapter||typeof this.adapter.loadLocal!=="function")throw Error("Local asset adapter not configured");const value=await this.adapter.loadLocal(e.path,e);this.loaded.set(id,value);return value;}
 release(id){const v=this.loaded.get(id);if(v&&this.adapter?.release)this.adapter.release(v);return this.loaded.delete(id);}
}
class LocalSaveStore{
 constructor(adapter){this.adapter=adapter||null;this.schema=1;}
 setAdapter(adapter){this.adapter=adapter;}
 async save(slot,data){if(!this.adapter||!this.adapter.write)throw Error("Local save adapter not configured");return this.adapter.write(slot,JSON.stringify({schema:this.schema,savedAt:Date.now(),data}));}
 async load(slot){if(!this.adapter||!this.adapter.read)throw Error("Local save adapter not configured");const raw=await this.adapter.read(slot);if(raw==null)return null;const p=JSON.parse(raw);if(p.schema!==this.schema)throw Error("Unsupported save schema");return p.data;}
}
class UIModel{
 constructor(language="en"){this.language=language;this.strings=new Map();this.state=new Map();this.events=new EventBus();}
 addLocale(code,strings){this.strings.set(code,{...(this.strings.get(code)||{}),...strings});}
 setLanguage(code){this.language=code;this.events.emit("language:changed",{code});}
 t(key,params={}){let s=this.strings.get(this.language)?.[key]??this.strings.get("en")?.[key]??key;for(const [k,v] of Object.entries(params))s=s.replaceAll("{"+k+"}",String(v));return s;}
 set(key,value){this.state.set(key,value);this.events.emit("state:changed",{key,value});}
 get(key){return this.state.get(key);}
}
class NUGameKernel{
 constructor(){this.world=new EntityWorld();this.simulation=new FixedSimulation();this.physics=new PhysicsSystem();this.gameplay=new GameplayRules();this.ai=new BehaviorAI();this.animation=new AnimationStateMachine();this.camera=new CameraRig();this.assets=new AssetCatalog();this.saves=new LocalSaveStore();this.ui=new UIModel("en");this.simulation.addSystem("physics",(dt)=>this.physics.step(this.world,dt),10);this.simulation.addSystem("ai",(dt)=>this.ai.update(this.world,dt,{game:this}),20);this.simulation.addSystem("animation",(dt)=>this.animation.update(dt),30);}
 setRenderMotionScale(value){return this.physics.setMotionScale(value);}
 update(realSeconds){return this.simulation.advance(realSeconds);}
 getStatus(){return {version:"1.0.0",platformIndependent:true,systems:["world","simulation","physics","gameplay","ai","animation","camera","assets","save","ui"],simulation:this.simulation.getStatus(),motionScale:this.physics.motionScale,motionScaleTarget:this.physics.motionScaleTarget,entities:this.world.entities.size,assets:this.assets.manifest.size};}
}
root.NUGameKernelClass=NUGameKernel;root.NUGameKernel=root.NUGameKernel||new NUGameKernel();
})(typeof globalThis!=="undefined"?globalThis:this);
