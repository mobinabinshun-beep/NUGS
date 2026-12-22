/* N.U Interaction Engine v1.0.0 — normalized pointer, keyboard and gamepad events. */
(function(root){"use strict";
class NUInteractionEngine{
 constructor(){this.target=null;this.handlers=[];this.listeners=new Set();this.budget=0;this.state="idle";}
 start(){this.target=root;this._listen("keydown",e=>this.emit({type:"key-down",key:e.key,code:e.code}));this._listen("keyup",e=>this.emit({type:"key-up",key:e.key,code:e.code}));this._listen("pointerdown",e=>this.emit({type:"pointer-down",x:e.clientX,y:e.clientY,button:e.button}));this._listen("pointerup",e=>this.emit({type:"pointer-up",x:e.clientX,y:e.clientY,button:e.button}));this._listen("pointermove",e=>this.emit({type:"pointer-move",x:e.clientX,y:e.clientY}));this._listen("gamepadconnected",e=>this.emit({type:"gamepad-connected",index:e.gamepad.index,id:e.gamepad.id}));this._listen("gamepaddisconnected",e=>this.emit({type:"gamepad-disconnected",index:e.gamepad.index}));this.state="running";return this.getStatus();}
 setBudget(v){this.budget=Number(v)||0;}
 _listen(name,fn){root.addEventListener(name,fn);this.handlers.push(()=>root.removeEventListener(name,fn));}
 onInput(fn){this.listeners.add(fn);return()=>this.listeners.delete(fn);}
 emit(event){this.listeners.forEach(fn=>{try{fn(event);}catch(e){setTimeout(()=>{throw e;},0);}});}
 pollGamepads(){return root.navigator&&root.navigator.getGamepads?Array.from(root.navigator.getGamepads()).filter(Boolean):[];}
 getStatus(){return {id:"interaction",state:this.state,budget:this.budget,gamepads:this.pollGamepads().length};}
 stop(){this.handlers.forEach(fn=>fn());this.handlers=[];this.listeners.clear();this.state="stopped";}
}
root.NUInteractionEngineClass=NUInteractionEngine;root.NUInteractionEngine=root.NUInteractionEngine||new NUInteractionEngine();
})(typeof window!=="undefined"?window:globalThis);
