/* N.U Modular Engine Hub v1.0.0
 * Coordinates lifecycle and cooperative budgets for independently registered engines.
 * Engines run in the page background; this does not create OS-level CPU/GPU reservations.
 */
(function(root){
  "use strict";
  class NUEngineHub{
    constructor(manager){this.manager=manager||root.NUResourceManager;this.engines=new Map();this.started=false;this.events=new Map();this.unsubscribeBudget=this.manager&&this.manager.on("budget",budgets=>{this.engines.forEach((record,id)=>{record.budget=Number(budgets[id])||0;this.emit("budget",{id,budget:record.budget});});});}
    on(name,fn){if(!this.events.has(name))this.events.set(name,new Set());this.events.get(name).add(fn);return()=>this.events.get(name).delete(fn);}
    emit(name,data){(this.events.get(name)||[]).forEach(fn=>{try{fn(data);}catch(e){setTimeout(()=>{throw e;},0);}});}
    register(id,engine,options){
      if(!id||!engine)throw new TypeError("Engine id and implementation are required.");
      if(this.engines.has(id))throw new Error("Engine already registered: "+id);
      const opts=Object.assign({parentId:"micro-world",weight:10,min:0,priority:10,enabled:true,resourceManaged:true,required:false},options||{});
      const record={id,engine,options:opts,state:"registered",budget:0,error:null};
      this.engines.set(id,record);
      if(this.manager&&opts.resourceManaged)this.manager.registerSubsystem(id,{parentId:opts.parentId,weight:opts.weight,min:opts.min,priority:opts.priority,onBudget:value=>{record.budget=value;if(typeof engine.setBudget==="function")engine.setBudget(value);this.emit("budget",{id,budget:value});}});
      this.emit("registered",{id});
      if(this.started&&opts.enabled)this.start(id);
      return this.describe(id);
    }
    async start(id){
      const r=this.engines.get(id);if(!r||r.state==="running"||!r.options.enabled)return this.describe(id);
      try{r.state="starting";if(typeof r.engine.start==="function")await r.engine.start({manager:this.manager,hub:this,budget:r.budget});r.state="running";r.error=null;this.emit("started",{id});}
      catch(error){r.state="error";r.error=String(error);this.emit("error",{id,error:r.error});}
      return this.describe(id);
    }
    async startAll(){
      this.started=true;
      for(const [id,r] of this.engines){if(r.options.enabled)await this.start(id);}
      const failures=this.getStatus().filter(item=>{const record=this.engines.get(item.id);return record&&record.options.required&&item.state!=="running";});
      if(failures.length){
        this.started=false;
        const rollbackErrors=[];
        for(const [id,r] of Array.from(this.engines.entries()).reverse()){
          if(r.state!=="running")continue;
          try{await this.stop(id);}catch(error){rollbackErrors.push({id,error:String(error)});}
        }
        const error=new Error("Required N.U engines failed to start: "+failures.map(x=>x.id+" ("+x.error+")").join(", "));
        error.failures=failures;
        error.rollbackErrors=rollbackErrors;
        this.emit("required-start-failed",{failures,rollbackErrors});
        throw error;
      }
      return this.getStatus();
    }
    async stop(id){const r=this.engines.get(id);if(!r)return false;try{if(typeof r.engine.stop==="function")await r.engine.stop();}finally{r.state="stopped";this.emit("stopped",{id});}return true;}
    async unregister(id){const r=this.engines.get(id);if(!r)return false;await this.stop(id);this.engines.delete(id);if(this.manager&&r.options.resourceManaged)this.manager.unregisterSubsystem(id);this.emit("unregistered",{id});return true;}
    get(id){const r=this.engines.get(id);return r?r.engine:null;}
    describe(id){const r=this.engines.get(id);return r?{id,state:r.state,budget:r.budget,priority:r.options.priority,required:r.options.required,error:r.error}:null;}
    getStatus(){return Array.from(this.engines.keys()).map(id=>this.describe(id));}
    async destroy(){for(const id of Array.from(this.engines.keys()))await this.stop(id);if(this.unsubscribeBudget)this.unsubscribeBudget();this.unsubscribeBudget=null;this.started=false;this.events.clear();}
  }
  root.NUEngineHubClass=NUEngineHub;
  root.NUEngineHub=root.NUEngineHub||new NUEngineHub(root.NUResourceManager);
})(typeof window!=="undefined"?window:globalThis);
