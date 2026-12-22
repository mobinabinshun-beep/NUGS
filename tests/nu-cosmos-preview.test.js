"use strict";
const assert=require("node:assert/strict");
const core=require("../src/cosmos/nu-cosmos-preview.js");
const a=core.generateStars(128,42),b=core.generateStars(128,42),c=core.generateStars(128,43);
assert.equal(a.length,512,"each star has xyz + size");
assert.deepEqual(a,b,"same seed must produce identical star field");
assert.notDeepEqual(a,c,"different seeds must produce a different star field");
for(let i=0;i<a.length;i+=4){assert.ok(Number.isFinite(a[i])&&Number.isFinite(a[i+1])&&Number.isFinite(a[i+2]));assert.ok(a[i+3]>0);}
const p=core.perspective(Math.PI/3,16/9,.1,1000);
assert.equal(p.length,16);
assert.ok(p[0]>0&&p[5]>0&&p[11]===-1);
const view=core.lookAt([0,0,10],[0,0,0],[0,1,0]);
assert.equal(view.length,16);
assert.ok(Math.abs(view[14]+10)<1e-6,"camera view translation must match eye position");
console.log("N.U Cosmos preview core: PASS (deterministic stars, finite geometry, perspective, look-at)");
