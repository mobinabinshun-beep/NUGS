/* Node regression tests for hierarchical N.U domain budgets. */
"use strict";
const assert = require("node:assert/strict");
require("../src/runtime/nu-resource-manager.js");
require("../src/runtime/nu-engine-hub.js");

const ResourceManager = globalThis.NUResourceManagerClass;
const EngineHub = globalThis.NUEngineHubClass;
const worldChildren = {
  observerTime: 8, cosmos: 18, lighting: 12, atmosphere: 20,
  weather: 18, nearAir: 7, ocean: 9, terrain: 5, ambientAudio: 3, cameraWorld: 15
};
const gameplayChildren = { simulation: 70, interaction: 15, cameraGameplay: 15 };
const close = (a, b) => Math.abs(a - b) < 1e-10;

async function main() {
  const manager = new ResourceManager({ cache: false });
  manager.registerDomain("world", { share: 0.5, children: worldChildren });
  manager.registerDomain("gameplay", { share: 0.5, children: gameplayChildren });

  let observerBudget = -1;
  manager.registerSubsystem("world-clock", {
    domain: "world", budgetKey: "observerTime", weight: 8,
    onBudget: value => { observerBudget = value; }
  });
  manager.registerSubsystem("earth-phase", {
    domain: "world", budgetKey: "observerTime", weight: 8
  });
  manager.registerSubsystem("celestial", {
    domain: "world", budgetKey: "cosmos", weight: 18
  });
  manager.registerSubsystem("game-core", {
    domain: "gameplay", budgetKey: "simulation", weight: 70
  });
  manager.registerSubsystem("input", {
    domain: "gameplay", budgetKey: "interaction", weight: 30
  });

  await manager.calibrate();
  const total = manager.getProfile().stableBudget;
  const budgets = manager.getBudgets();
  const domainBudgets = manager.getDomainBudgets();

  assert.ok(close(manager.getMaxStableBudget(), 0.5), "maximum stable N.U budget follows the Resource Manager cap");
  assert.ok(close(manager.getDomainShare("world"), 0.5), "World domain share is explicit");
  assert.ok(close(manager.getDomainChildShare("world", "cosmos"), 18 / 115), "child share is normalized within its parent");
  assert.ok(close(manager.getMaxChildBudget("world", "cosmos"), 0.5 * 0.5 * 18 / 115), "child maximum budget is derived from the same central profile");
  assert.ok(close(domainBudgets.world, total * 0.5), "World owns half the usable N.U budget");
  assert.ok(close(domainBudgets.gameplay, total * 0.5), "Gameplay owns half the usable N.U budget");
  assert.ok(close(Object.keys(worldChildren).reduce((sum, id) => sum + budgets[id], 0), domainBudgets.world),
    "World child budgets are nested and sum to World");
  assert.ok(close(Object.keys(gameplayChildren).reduce((sum, id) => sum + budgets[id], 0), domainBudgets.gameplay),
    "Gameplay child budgets are nested and sum to Gameplay");
  assert.ok(close(budgets.cameraWorld, domainBudgets.world * 15 / 115), "World-facing camera work is charged inside World");
  assert.ok(close(budgets.cameraGameplay, domainBudgets.gameplay * 15 / 100), "Gameplay-facing camera work is charged inside Gameplay");
  assert.ok(budgets.cameraWorld > 0 && budgets.cameraGameplay > 0, "shared Camera receives both attributed slices");
  const cameraHub = new EngineHub(manager);
  cameraHub.register("shared-camera", {}, { resourceManaged: false, budgetKeys: ["cameraWorld", "cameraGameplay"] });
  manager._allocate();
  assert.ok(close(cameraHub.describe("shared-camera").budget, budgets.cameraWorld + budgets.cameraGameplay),
    "Engine Hub diagnostics report the sum of shared Camera attribution slices");
  assert.equal(Object.prototype.hasOwnProperty.call(budgets, "camera"), false, "Camera has no third independent budget pool");
  assert.ok(close(observerBudget, budgets.observerTime), "subsystems sharing one child key receive the same child budget");
  assert.ok(close(manager.getSubsystem("earth-phase").budget, observerBudget), "child budget lookup uses the shared budget key");
  assert.ok(close(Object.values(budgets).reduce((sum, value) => sum + value, 0), total),
    "all child allocations sum to the usable N.U budget");

  const dayWeights = Object.assign({}, worldChildren, { cosmos: 2, lighting: 20, atmosphere: 28 });
  const worldBeforePhase = manager.getDomainBudgets().world;
  const gameplayBeforePhase = manager.getDomainBudgets().gameplay;
  const nightBase = manager.getBudgets();
  manager.setDomainChildWeights("world", dayWeights);
  const dayBudgets = manager.getBudgets();
  assert.ok(close(manager.getDomainBudgets().world, worldBeforePhase), "day profile preserves the World parent budget");
  assert.ok(close(manager.getDomainBudgets().gameplay, gameplayBeforePhase), "day profile does not alter Gameplay budget");
  assert.ok(dayBudgets.cosmos < nightBase.cosmos, "day profile transfers render budget away from faint Cosmos presentation");
  assert.ok(dayBudgets.atmosphere > nightBase.atmosphere && dayBudgets.lighting > nightBase.lighting,
    "day profile reallocates child budget to Atmosphere and Lighting");
  assert.ok(close(Object.keys(worldChildren).reduce((sum, id) => sum + dayBudgets[id], 0), worldBeforePhase),
    "dynamic phase weights conserve the World parent budget");
  assert.throws(() => manager.setDomainChildWeights("world", { cosmos: 1 }), /preserve the registered child keys/,
    "dynamic profiles cannot add or remove child domains");
  manager.resetDomainChildWeights("world");
  assert.deepEqual(manager.getBudgets(), nightBase, "reset restores the registered baseline profile");

    const beforeNetworkChange = manager.getBudgets();
  manager.networkTier = "limited";
  manager._allocate();
  assert.deepEqual(manager.getBudgets(), beforeNetworkChange,
    "network quality must not shrink local simulation/world budgets");

  assert.throws(() => manager.registerSubsystem("unmapped", { weight: 1 }), /must belong to a registered budget domain/,
    "new subsystems must declare a parent domain after hierarchical mode is enabled");
  assert.throws(() => manager.registerSubsystem("bad-child", { domain: "world", budgetKey: "missing" }), /Unknown child budget key/,
    "subsystems cannot register an undeclared child budget key");
  assert.throws(() => manager.registerDomain("extra", { share: 0.1, children: { extra: 1 } }), /cannot exceed/,
    "domain shares cannot exceed the global budget");
  assert.throws(() => manager.registerDomain("invalid", { share: 0.1, children: { bad: -1 } }), /Child weights/,
    "negative child weights are rejected");

  const legacy = new ResourceManager({ cache: false });
  legacy.registerSubsystem("legacy-engine", { weight: 1 });
  await legacy.calibrate();
  const legacyBefore = legacy.getBudgets();
  legacy.networkTier = "limited";
  legacy._allocate();
  assert.deepEqual(legacy.getBudgets(), legacyBefore,
    "network quality does not globally scale the legacy cooperative budget either");

  console.log("N.U hierarchical budget tests: PASS");
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
