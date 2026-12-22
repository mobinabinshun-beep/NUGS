/* N.U Unified Resource Manager
 * Central calibration and cooperative resource-budget enforcement.
 * Browser limits: this governs N.U workloads; it cannot reserve or lock OS CPU cores.
 */
(function (root) {
  "use strict";

  const VERSION = "1.0.0";
  const CACHE_KEY = "nu.resource-profile.v1";
  const CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
  const DEFAULTS = [
    { id: "core", weight: 30, min: 20, priority: 100 },
    { id: "ui", weight: 20, min: 12, priority: 90 },
    { id: "sky", weight: 15, min: 0, priority: 60 },
    { id: "effects", weight: 10, min: 0, priority: 35 },
    { id: "assets", weight: 15, min: 4, priority: 50 },
    { id: "other", weight: 10, min: 0, priority: 20 }
  ];

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const safeNumber = (n, fallback) => Number.isFinite(Number(n)) ? Number(n) : fallback;

  class NUResourceManager {
    constructor(options) {
      this.options = Object.assign({ budgetRatio: 0.5, cacheTtl: CACHE_TTL, cache: true }, options || {});
      this.subsystems = new Map(DEFAULTS.map(s => [s.id, Object.assign({}, s, { onBudget: null, usage: 0 })]));
      this.profile = null;
      this.budgets = {};
      this.listeners = new Map();
      this.started = false;
      this.networkTier = "normal";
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
      const connection = nav.connection || nav.mozConnection || nav.webkitConnection || {};
      return [
        VERSION, root.location ? root.location.origin : "local",
        root.location ? root.location.pathname : "/",
        nav.userAgent || "unknown", nav.platform || "unknown",
        nav.hardwareConcurrency || "unknown", nav.deviceMemory || "unknown",
        connection.effectiveType || "unknown", connection.saveData ? "save-data" : "normal"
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
      const cpuScore = clamp(cores / 8, 0.15, 1);
      const memoryScore = clamp(memoryGb / 8, 0.15, 1);
      const deviceScore = clamp(cpuScore * 0.4 + memoryScore * 0.3 + gpuScore * 0.3, 0.15, 1);
      const networkPenalty = saveData || effectiveType === "slow-2g" || effectiveType === "2g" ? 0.65 :
        effectiveType === "3g" || rtt > 500 || (downlink > 0 && downlink < 1) ? 0.82 : 1;

      return {
        cores, memoryGb, gpuScore: Number(gpuScore.toFixed(3)),
        deviceScore: Number(deviceScore.toFixed(3)),
        networkPenalty, effectiveType, rtt, downlink, saveData, reducedMotion,
        sampledAt: new Date().toISOString()
      };
    }

    async calibrate(options) {
      const force = !!(options && options.force);
      if (!force) {
        const cached = this._readCache();
        if (cached) {
          this.profile = cached;
          this._allocate();
          this.emit("calibrated", { profile: this.getProfile(), source: "cache" });
          this._attachObservers();
          return this.getProfile();
        }
      }
      const measured = this._measure();
      const rawCapacity = measured.deviceScore;
      const budget = clamp(rawCapacity * this.options.budgetRatio, 0.05, 0.5);
      this.profile = {
        version: VERSION,
        mode: "web",
        capacity: Number(rawCapacity.toFixed(3)),
        budgetRatio: this.options.budgetRatio,
        stableBudget: Number(budget.toFixed(3)),
        locked: true,
        environment: measured,
        createdAt: Date.now()
      };
      this._allocate();
      this._writeCache(this.profile);
      this.emit("calibrated", { profile: this.getProfile(), source: "fresh" });
      this._attachObservers();
      return this.getProfile();
    }

    _allocate() {
      if (!this.profile) return;
      const total = this.profile.stableBudget;
      const specs = Array.from(this.subsystems.values()).map(s => ({
        id: s.id, weight: s.weight, min: s.min, priority: s.priority
      }));
      const all = specs.length ? specs : DEFAULTS;
      const minTotal = all.reduce((sum, s) => sum + s.min, 0);
      const scale = minTotal > total ? total / minTotal : 1;
      const remaining = Math.max(0, total - Math.min(total, minTotal));
      const weightTotal = all.reduce((sum, s) => sum + s.weight, 0) || 1;
      const next = {};
      all.forEach(s => { next[s.id] = s.min * scale + remaining * s.weight / weightTotal; });
      const tierFactor = this.networkTier === "limited" ? 0.65 : this.networkTier === "degraded" ? 0.82 : 1;
      Object.keys(next).forEach(id => { next[id] = Number((next[id] * tierFactor).toFixed(4)); });
      this.budgets = next;
      this.emit("budget", this.getBudgets());
    }

    registerSubsystem(id, options) {
      if (!id || typeof id !== "string") throw new TypeError("Subsystem id must be a non-empty string.");
      const config = Object.assign({ weight: 10, min: 0, priority: 10, onBudget: null }, options || {});
      this.subsystems.set(id, {
        id, weight: Math.max(0, safeNumber(config.weight, 10)),
        min: Math.max(0, safeNumber(config.min, 0)),
        priority: safeNumber(config.priority, 10),
        onBudget: typeof config.onBudget === "function" ? config.onBudget : null,
        usage: 0
      });
      this._allocate();
      this._notifySubsystem(id);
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
      return { id, budget: this.budgets[id] || 0, usage: sub.usage, priority: sub.priority };
    }

    getBudgets() { return Object.assign({}, this.budgets); }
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
      this.subsystems.forEach((_, id) => this._notifySubsystem(id));
    }

    getStatus() {
      return {
        version: VERSION, calibrated: !!this.profile,
        locked: !!(this.profile && this.profile.locked),
        profile: this.getProfile(), budgets: this.getBudgets(),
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
