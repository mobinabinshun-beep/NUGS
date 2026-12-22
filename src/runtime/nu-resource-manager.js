/* N.U Unified Resource Manager
 * Central calibration and cooperative resource-budget enforcement.
 * Browser limits: this governs N.U workloads; it cannot reserve or lock OS CPU cores.
 */
(function (root) {
  "use strict";

  const VERSION = "1.1.0";
  const CACHE_KEY = "nu.resource-profile.v1";
  const CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
  const RENDER_GROUPS = Object.freeze({
    "macro-rendering": { share: 0.5, children: ["macro-world", "macro-gameplay"] },
    "micro-rendering": { share: 0.5, children: ["micro-world", "micro-gameplay"] }
  });
  const DOMAIN_PARENT = Object.freeze({
    "macro-world": "macro-rendering",
    "macro-gameplay": "macro-rendering",
    "micro-world": "micro-rendering",
    "micro-gameplay": "micro-rendering"
  });

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const safeNumber = (n, fallback) => Number.isFinite(Number(n)) ? Number(n) : fallback;

  class NUResourceManager {
    constructor(options) {
      this.options = Object.assign({ budgetRatio: 0.5, cacheTtl: CACHE_TTL, cache: true }, options || {});
      this.subsystems = new Map();
      this.groupBudgets = {};
      this.domainBudgets = {};
      this.profile = null;
      this.budgets = {};
      this.listeners = new Map();
      this.started = false;
      this.networkTier = "normal";
      this.calibrationSource = "none";
      this.calibrationReason = "not-calibrated";
      this._networkHandler = () => this._adaptNetwork();
      this._visibilityHandler = () => this.emit("visibility", { hidden: !!(root.document && root.document.hidden) });
    }

    on(event, callback) {
      if (typeof callback !== "function") return () => {};
      if (!this.listeners.has(event)) this.listeners.set(event, new Set());
      this.listeners.get(event).add(callback);
      return () => this.listeners.get(event).delete(callback);
    }

    emit(event, detail) {
      (this.listeners.get(event) || []).forEach(fn => {
        try { fn(detail); } catch (error) { setTimeout(() => { throw error; }, 0); }
      });
      if (root.dispatchEvent && typeof root.CustomEvent === "function") {
        root.dispatchEvent(new CustomEvent("nu:resource:" + event, { detail }));
      }
    }

    _environmentKey() {
      const nav = root.navigator || {};
      // Hardware profile identity is intentionally independent of network quality.
      // Network changes adapt presentation budgets without forcing hardware recalibration.
      return [
        VERSION, root.location ? root.location.origin : "local",
        root.location ? root.location.pathname : "/",
        nav.userAgent || "unknown", nav.platform || "unknown",
        nav.hardwareConcurrency || "unknown", nav.deviceMemory || "unknown"
      ].join("|");
    }

    _readCache() {
      if (!this.options.cache || !root.localStorage) return null;
      try {
        const saved = JSON.parse(root.localStorage.getItem(CACHE_KEY) || "null");
        if (!saved || saved.key !== this._environmentKey()) return null;
        if (Date.now() - saved.createdAt > this.options.cacheTtl) return null;
        return saved.profile || null;
      } catch (_) { return null; }
    }

    _writeCache(profile) {
      if (!this.options.cache || !root.localStorage) return;
      try {
        root.localStorage.setItem(CACHE_KEY, JSON.stringify({
          key: this._environmentKey(), createdAt: Date.now(), profile
        }));
      } catch (_) { /* Private mode / storage quota: continue without cache. */ }
    }

    _measure() {
      const nav = root.navigator || {};
      const connection = nav.connection || nav.mozConnection || nav.webkitConnection || {};
      const cores = clamp(safeNumber(nav.hardwareConcurrency, 2), 1, 64);
      const memoryGb = clamp(safeNumber(nav.deviceMemory, 4), 0.5, 64);
      let gpuScore = 0.55;
      try {
        const canvas = root.document && root.document.createElement("canvas");
        const gl = canvas && (canvas.getContext("webgl2") || canvas.getContext("webgl"));
        if (gl) {
          const texture = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 2048;
          const units = gl.getParameter(gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS) || 8;
          gpuScore = clamp((Math.log2(texture) - 10) / 4 * 0.7 + units / 64 * 0.3, 0.2, 1);
          const lose = gl.getExtension("WEBGL_lose_context");
          if (lose) lose.loseContext();
        }
      } catch (_) { /* GPU probing is optional and must never block startup. */ }

      const saveData = !!connection.saveData;
      const effectiveType = connection.effectiveType || "unknown";
      const rtt = safeNumber(connection.rtt, 0);
      const downlink = safeNumber(connection.downlink, 0);
      const reducedMotion = !!(root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches);
      const viewport = { width: root.innerWidth || 0, height: root.innerHeight || 0, pixelRatio: clamp(safeNumber(root.devicePixelRatio, 1), 1, 4), screenWidth: safeNumber(root.screen && root.screen.width, 0), screenHeight: safeNumber(root.screen && root.screen.height, 0) };
      const cpuScore = clamp(cores / 8, 0.15, 1);
      const memoryScore = clamp(memoryGb / 8, 0.15, 1);
      const deviceScore = clamp(cpuScore * 0.4 + memoryScore * 0.3 + gpuScore * 0.3, 0.15, 1);
      const networkPenalty = saveData || effectiveType === "slow-2g" || effectiveType === "2g" ? 0.65 :
        effectiveType === "3g" || rtt > 500 || (downlink > 0 && downlink < 1) ? 0.82 : 1;

      return {
        cores, memoryGb, gpuScore: Number(gpuScore.toFixed(3)),
        deviceScore: Number(deviceScore.toFixed(3)),
        networkPenalty, effectiveType, rtt, downlink, saveData, reducedMotion, viewport,
        sampledAt: new Date().toISOString()
      };
    }

    async calibrate(options) {
      const force = !!(options && options.force);
      if (!force) {
        const cached = this._readCache();
        if (cached) {
          this.profile = cached;
          this.calibrationSource = "cache";
          this.calibrationReason = "valid-profile-reuse";
          this._allocate();
          this.emit("calibrated", { profile: this.getProfile(), source: "cache", reason: this.calibrationReason });
          this._attachObservers();
          return this.getProfile();
        }
      }
      const measured = this._measure();
      const rawCapacity = measured.deviceScore;
      const budget = clamp(rawCapacity * this.options.budgetRatio, 0.05, 0.5);
      this.calibrationSource = "fresh";
      this.calibrationReason = options && options.reason ? String(options.reason) : (force ? "forced" : "cache-miss");
      this.profile = {
        version: VERSION,
        mode: "web",
        capacity: Number(rawCapacity.toFixed(4)),
        budgetRatio: this.options.budgetRatio,
        stableBudget: Number(budget.toFixed(4)),
        locked: true,
        environment: measured,
        createdAt: Date.now()
      };
      this._allocate();
      this._writeCache(this.profile);
      this.emit("calibrated", { profile: this.getProfile(), source: "fresh", reason: this.calibrationReason });
      this._attachObservers();
      return this.getProfile();
    }

    _allocate() {
      if (!this.profile) return;
      const total = this.profile.stableBudget;
      const groups = {};
      const domains = {};
      const next = {};
      Object.entries(RENDER_GROUPS).forEach(([groupId, group]) => {
        const groupBudget = total * group.share;
        groups[groupId] = groupBudget;
        group.children.forEach(domainId => {
          const domainBudget = groupBudget / group.children.length;
          domains[domainId] = domainBudget;
          const children = Array.from(this.subsystems.values()).filter(s => s.parentId === domainId);
          const weightTotal = children.reduce((sum, s) => sum + s.weight, 0);
          children.forEach(s => { next[s.id] = weightTotal > 0 ? domainBudget * s.weight / weightTotal : 0; });
        });
      });
      Object.keys(next).forEach(id => { next[id] = Number(next[id].toFixed(6)); });
      this.groupBudgets = groups;
      this.domainBudgets = domains;
      this.budgets = next;
      this.emit("budget", this.getBudgets());
      this.emit("allocation", this.getAllocationTree());
      this.subsystems.forEach((_, id) => this._notifySubsystem(id));
    }

    registerSubsystem(id, options) {
      if (!id || typeof id !== "string") throw new TypeError("Subsystem id must be a non-empty string.");
      const config = Object.assign({ parentId: "micro-world", weight: 10, min: 0, priority: 10, onBudget: null }, options || {});
      if (!DOMAIN_PARENT[config.parentId]) throw new TypeError("Unknown render budget parent: " + config.parentId);
      this.subsystems.set(id, {
        id, parentId: config.parentId, weight: Math.max(0, safeNumber(config.weight, 10)),
        min: Math.max(0, safeNumber(config.min, 0)),
        priority: safeNumber(config.priority, 10),
        onBudget: typeof config.onBudget === "function" ? config.onBudget : null,
        usage: 0
      });
      this._allocate();
      if (!this.profile) this._notifySubsystem(id);
      return this.getSubsystem(id);
    }

    unregisterSubsystem(id) {
      const removed = this.subsystems.delete(id);
      if (removed) this._allocate();
      return removed;
    }

    _notifySubsystem(id) {
      const sub = this.subsystems.get(id);
      if (sub && sub.onBudget) {
        try { sub.onBudget(this.budgets[id] || 0, this.getProfile()); } catch (error) {
          this.emit("error", { subsystem: id, message: String(error) });
        }
      }
    }

    reportUsage(id, usage) {
      const sub = this.subsystems.get(id);
      if (!sub) return null;
      sub.usage = clamp(safeNumber(usage, 0), 0, 1);
      const budget = this.budgets[id] || 0;
      const report = { id, usage: sub.usage, budget, overBudget: sub.usage > budget };
      this.emit("usage", report);
      return report;
    }

    getSubsystem(id) {
      const sub = this.subsystems.get(id);
      if (!sub) return null;
      return { id, parentId: sub.parentId, budget: this.budgets[id] || 0, usage: sub.usage, priority: sub.priority };
    }

    getBudgets() { return Object.assign({}, this.budgets); }
    getGroupBudgets() { return Object.assign({}, this.groupBudgets); }
    getDomainBudgets() { return Object.assign({}, this.domainBudgets); }
    getAllocationTree() {
      return { totalRenderBudget: this.profile ? this.profile.stableBudget : 0,
        groups: Object.fromEntries(Object.entries(RENDER_GROUPS).map(([id, group]) => [id, {
          budget: this.groupBudgets[id] || 0,
          children: Object.fromEntries(group.children.map(domainId => [domainId, {
            budget: this.domainBudgets[domainId] || 0,
            engines: Array.from(this.subsystems.values()).filter(s => s.parentId === domainId).map(s => ({ id: s.id, budget: this.budgets[s.id] || 0 }))
          }]))
        }]))
      };
    }
    getProfile() { return this.profile ? JSON.parse(JSON.stringify(this.profile)) : null; }

    async recalibrate() {
      if (root.localStorage) {
        try { root.localStorage.removeItem(CACHE_KEY); } catch (_) {}
      }
      return this.calibrate({ force: true });
    }

    _attachObservers() {
      if (this.started) return;
      this.started = true;
      const nav = root.navigator || {};
      const connection = nav.connection || nav.mozConnection || nav.webkitConnection;
      if (connection && connection.addEventListener) connection.addEventListener("change", this._networkHandler);
      if (root.addEventListener) {
        root.addEventListener("online", this._networkHandler);
        root.addEventListener("offline", this._networkHandler);
      }
      if (root.document && root.document.addEventListener) root.document.addEventListener("visibilitychange", this._visibilityHandler);
      this._adaptNetwork();
    }

    _adaptNetwork() {
      const nav = root.navigator || {};
      const c = nav.connection || nav.mozConnection || nav.webkitConnection || {};
      const type = c.effectiveType || "unknown";
      const poor = !nav.onLine || c.saveData || type === "slow-2g" || type === "2g" || safeNumber(c.rtt, 0) > 700;
      const moderate = type === "3g" || safeNumber(c.rtt, 0) > 350 || (safeNumber(c.downlink, 0) > 0 && c.downlink < 1.5);
      const next = poor ? "limited" : moderate ? "degraded" : "normal";
      if (next === this.networkTier) return;
      this.networkTier = next;
      this._allocate();
      this.emit("network", { tier: next, online: nav.onLine !== false, effectiveType: type });
    }

    getStatus() {
      return {
        version: VERSION, calibrated: !!this.profile,
        calibrationSource: this.calibrationSource, calibrationReason: this.calibrationReason,
        allocationPolicy: { totalStableBudgetRatio: this.options.budgetRatio, macroRenderingShare: 0.5, microRenderingShare: 0.5, worldSharePerTier: 0.5, gameplaySharePerTier: 0.5 },
        locked: !!(this.profile && this.profile.locked),
        profile: this.getProfile(), budgets: this.getBudgets(), groupBudgets: this.getGroupBudgets(),
        domainBudgets: this.getDomainBudgets(), allocationTree: this.getAllocationTree(),
        networkTier: this.networkTier,
        subsystems: Array.from(this.subsystems.keys()).map(id => this.getSubsystem(id))
      };
    }

    destroy() {
      const nav = root.navigator || {};
      const c = nav.connection || nav.mozConnection || nav.webkitConnection;
      if (c && c.removeEventListener) c.removeEventListener("change", this._networkHandler);
      if (root.removeEventListener) {
        root.removeEventListener("online", this._networkHandler);
        root.removeEventListener("offline", this._networkHandler);
      }
      if (root.document && root.document.removeEventListener) root.document.removeEventListener("visibilitychange", this._visibilityHandler);
      this.started = false;
      this.listeners.clear();
    }
  }

  const manager = new NUResourceManager();
  root.NUResourceManager = manager;
  root.NUResourceManagerClass = NUResourceManager;
})(typeof window !== "undefined" ? window : globalThis);
