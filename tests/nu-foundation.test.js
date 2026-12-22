/* Node built-in regression tests for N.U Sprint 0 foundation. */
"use strict";
const assert=require("node:assert/strict");
require("../src/core/nu-game-kernel.js");
require("../src/runtime/nu-engine-hub.js");

const {NUGameKernelClass,NUEngineHubClass}=globalThis;
function makeWorld(){
 const game=new NUGameKernelClass();
 const id=game.world.create(["test"]);
 game.world.add(id,"transform",{x:0,y:0});
 game.world.add(id,"body",{mass:1,vy:0});
 return {game,id};
}
async function main(){
 {
  const {game,id}=makeWorld();
  game.physics.step(game.world,1/60);
  assert.ok(game.world.get(id,"body").vy<0,"+Y-up gravity must accelerate toward negative Y");
  assert.ok(game.world.get(id,"transform").y<0,"a body released from rest must fall toward negative Y");
 }
 {
  const {game,id}=makeWorld();
  game.world.get(id,"body").kinematic=true;
  game.physics.step(game.world,1/60);
  assert.equal(game.world.get(id,"body").vy,0,"kinematic bodies must not be gravity-integrated");
  assert.equal(game.world.get(id,"transform").y,0);
 }
 {
  const {game,id}=makeWorld();
  game.physics.step(game.world,0);
  game.physics.step(game.world,-1);
  assert.equal(game.world.get(id,"body").vy,0,"non-positive time steps must be ignored");
 }
 {
  const manager={on:()=>()=>{},registerSubsystem:()=>{},unregisterSubsystem:()=>{}};
  const hub=new NUEngineHubClass(manager);
  let rolledBack=0;
  hub.register("started-before-failure",{start(){},stop(){rolledBack++;}},{required:false,resourceManaged:false});
  hub.register("required-core",{start:()=>{throw new Error("boot failure");}},{required:true});
  hub.register("optional-ui",{start:()=>{throw new Error("optional failure");}});
  await assert.rejects(hub.startAll(),/required-core/,"required engine failure must reject startAll");
  assert.equal(hub.describe("required-core").state,"error");
  assert.equal(hub.describe("optional-ui").state,"error");
  assert.equal(hub.describe("started-before-failure").state,"stopped","running modules roll back after a required failure");
  assert.equal(rolledBack,1,"rollback stops already-started modules");
  assert.equal(hub.started,false,"failed boot resets the Hub start latch");
 }
 {
  const manager={on:()=>()=>{},registerSubsystem:()=>{},unregisterSubsystem:()=>{}};
  const hub=new NUEngineHubClass(manager);
  hub.register("optional-preview",{start:()=>{throw new Error("optional failure");}},{required:false,resourceManaged:false});
  const status=await hub.startAll();
  assert.equal(status[0].state,"error","optional engine failure is recorded");
  assert.equal(hub.started,true,"optional engine failure does not block runtime startup");
 }
 console.log("N.U Sprint 0 foundation regression tests: PASS");
}
main().catch(error=>{console.error(error);process.exitCode=1;});
