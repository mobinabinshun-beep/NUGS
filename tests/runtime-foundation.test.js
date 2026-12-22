"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function load(path) {
  const context = vm.createContext({ console, setTimeout, clearTimeout });
  vm.runInContext(fs.readFileSync(path, "utf8"), context, { filename: path });
  return context;
}

test("JS physics uses +Y-up gravity and rejects invalid delta time", () => {
  const context = load("src/core/nu-game-kernel.js");
  const game = new context.NUGameKernelClass();
  const id = game.world.create(["falling"]);
  game.world.add(id, "transform", { x: 0, y: 0 });
  game.world.add(id, "body", { mass: 1, vx: 0, vy: 0, gravityScale: 1 });
  game.physics.step(game.world, 1 / 60);
  assert.ok(game.world.get(id, "body").vy < 0);
  assert.ok(game.world.get(id, "transform").y < 0);
  assert.throws(() => game.physics.step(game.world, 0), /positive finite number/);
  assert.throws(() => game.physics.step(game.world, -1), /positive finite number/);
  assert.throws(() => game.physics.step(game.world, NaN), /positive finite number/);
});

test("Engine Hub rejects boot when a required engine fails", async () => {
  const context = load("src/runtime/nu-engine-hub.js");
  const hub = new context.NUEngineHubClass(null);
  hub.register("core", { start() { throw new Error("intentional"); } }, {
    required: true,
    resourceManaged: false
  });
  await assert.rejects(hub.startAll(), /Required N[.]U engine/);
  assert.equal(hub.describe("core").state, "error");
});

test("Engine Hub allows optional engine failure without false core failure", async () => {
  const context = load("src/runtime/nu-engine-hub.js");
  const hub = new context.NUEngineHubClass(null);
  hub.register("optional-preview", { start() { throw new Error("optional"); } }, {
    required: false,
    resourceManaged: false
  });
  const status = await hub.startAll();
  assert.equal(status[0].state, "error");
  assert.equal(hub.started, true);
});
