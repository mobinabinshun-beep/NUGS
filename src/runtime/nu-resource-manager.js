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
      this.subsystems = new Map(DEFAULTS.map(s => [s.id, Object.assign({}, s, { onBudget: null, usage: 0, domain: null, budgetKey: s.id })]));
      this.domains = new Map();
      this.domainBudgets = {};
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
      const next = {};
      const nextDomainBudgets = {};

      if (this.domains.size) {
        this.subsystems.forEach(sub => { next[sub.budgetKey || sub.id] = 0; });
        this.domains.forEach(domain => {
          const domainBudget = total * domain.share;
          nextDomainBudgets[domain.id] = domainBudget;
          const entries = Object.entries(domain.children).map(([id, weight]) => {
            const members = Array.from(this.subsystems.values()).filter(
              sub => sub.domain === domain.id && (sub.budgetKey || sub.id) === id
            );
            return {
              id,
              weight,
              min: members.reduce((sum, sub) => sum + sub.min, 0)
            };
          });
          const minTotal = entries.reduce((sum, item) => sum + item.min, 0);
          const minScale = minTotal > domainBudget && minTotal > 0 ? domainBudget / minTotal : 1;
          const remaining = Math.max(0, domainBudget - minTotal * minScale);
          const weightTotal = entries.reduce((sum, item) => sum + item.weight, 0);
          entries.forEach(item => {
            next[item.id] = item.min * minScale + (weightTotal > 0 ? remaining * item.weight / weightTotal : 0);
          });
        });
      } else {
        const specs = Array.from(this.subsystems.values()).map(sub => ({
          id: sub.id, weight: sub.weight, min: sub.min
        }));
        const all = specs.length ? specs : DEFAULTS;
        const minTotal = all.reduce((sum, item) => sum + item.min, 0);
        const scale = minTotal > total && minTotal > 0 ? total / minTotal : 1;
        const remaining = Math.max(0, total - Math.min(total, minTotal));
        const weightTotal = all.reduce((sum, item) => sum + item.weight, 0) || 1;
        all.forEach(item => { next[item.id] = item.min * scale + remaining * item.weight / weightTotal; });
      }

      this.budgets = next;
      this.domainBudgets = nextDomainBudgets;
      this.emit("budget", this.getBudgets());
      this.subsystems.forEach((_, id) => this._notifySubsystem(id));
      this.domains.forEach(domain => {
        if (domain.onBudget) {
          try { domain.onBudget(this.domainBudgets[domain.id] || 0, this.getProfile()); }
          catch (error) { this.emit("error", { domain: domain.id, message: String(error) }); }
        }
      });
    }

    registerDomain(id, options) {
      if (!id || typeof id !== "string") throw new TypeError("Domain id must be a non-empty string.");
      if (this.domains.has(id)) throw new Error("Domain already registered: " + id);
      const config = Object.assign({ share: 0, children: {}, onBudget: null }, options || {});
      if (!Number.isFinite(config.share) || config.share < 0 || config.share > 1) {
        throw new RangeError("Domain share must be between 0 and 1.");
      }
      if (!config.children || typeof config.children !== "object" || Array.isArray(config.children)) {
        throw new TypeError("Domain children must be a weight map.");
      }
      const children = {};
      for (const [childId, weight] of Object.entries(config.children)) {
        if (!childId || !Number.isFinite(weight) || weight < 0) {
          throw new TypeError("Child weights must be named, finite and non-negative.");
        }
        children[childId] = weight;
      }
      if (!Object.keys(children).length || Object.values(children).every(weight => weight === 0)) {
        throw new RangeError("A domain must declare at least one positive child weight.");
      }
      const totalShare = Array.from(this.domains.values()).reduce((sum, domain) => sum + domain.share, 0) + config.share;
      if (totalShare > 1 + 1e-9) throw new RangeError("Domain shares cannot exceed the global N.U budget.");
      const domain = { id, share: config.share, children, baseChildren: Object.assign({}, children), onBudget: typeof config.onBudget === "function" ? config.onBudget : null };
      this.domains.set(id, domain);
      this._allocate();
      return { id, share: domain.share, children: Object.assign({}, domain.children) };
    }

    registerSubsystem(id, options) {
      if (!id || typeof id !== "string") throw new TypeError("Subsystem id must be a non-empty string.");
      const config = Object.assign({ weight: 10, min: 0, priority: 10, onBudget: null, domain: null, budgetKey: id }, options || {});
      if (typeof config.budgetKey !== "string" || !config.budgetKey) throw new TypeError("budgetKey must be a non-empty string.");
      if (this.domains.size && !config.domain) {
        throw new Error("Subsystem must belong to a registered budget domain: " + id);
      }
      if (config.domain) {
        const domain = this.domains.get(config.domain);
        if (!domain) throw new Error("Unknown budget domain: " + config.domain);
        if (!Object.prototype.hasOwnProperty.call(domain.children, config.budgetKey)) {
          throw new Error("Unknown child budget key " + config.budgetKey + " in domain " + config.domain);
        }
      }
      this.subsystems.set(id, {
        id,
        weight: Math.max(0, safeNumber(config.weight, 10)),
        min: Math.max(0, safeNumber(config.min, 0)),
        priority: safeNumber(config.priority, 10),
        domain: config.domain,
        budgetKey: config.budgetKey,
        onBudget: typeof config.onBudget === "function" ? config.onBudget : null,
        usage: 0
      });
      this._allocate();
      return this.getSubsystem(id);
    }

    setDomainChildWeights(domainId, weights) {
      const domain = this.domains.get(domainId);
      if (!domain) throw new Error("Unknown budget domain: " + domainId);
      if (!weights || typeof weights !== "object" || Array.isArray(weights)) {
        throw new TypeError("Domain child weights must be a weight map.");
      }
      const keys = Object.keys(domain.children);
      const nextKeys = Object.keys(weights);
      if (keys.length !== nextKeys.length || keys.some(key => !Object.prototype.hasOwnProperty.call(weights, key))) {
        throw new Error("Dynamic child weights must preserve the registered child keys.");
      }
      const next = {};
      for (const key of keys) {
        const weight = weights[key];
        if (!Number.isFinite(weight) || weight < 0) throw new TypeError("Child weights must be finite and non-negative.");
        next[key] = weight;
      }
      if (Object.values(next).every(weight => weight === 0)) throw new RangeError("At least one child weight must be positive.");
      domain.children = next;
      this._allocate();
      return Object.assign({}, domain.children);
    }

    resetDomainChildWeights(domainId) {
      const domain = this.domains.get(domainId);
      if (!domain) throw new Error("Unknown budget domain: " + domainId);
      domain.children = Object.assign({}, domain.baseChildren);
      this._allocate();
      return Object.assign({}, domain.children);
    }

    unregisterSubsystem(id) {
      const removed = this.subsystems.delete(id);
      if (removed) this._allocate();
      return removed;
    }

    _notifySubsystem(id) {
      const sub = this.subsystems.get(id);
      if (sub && sub.onBudget) {
        const key = sub.budgetKey || sub.id;
        try { sub.onBudget(this.budgets[key] || 0, this.getProfile()); } catch (error) {
          this.emit("error", { subsystem: id, message: String(error) });
        }
      }
    }

    reportUsage(id, usage) {
      const sub = this.subsystems.get(id);
      if (!sub) return null;
      sub.usage = clamp(safeNumber(usage, 0), 0, 1);
      const budget = this.budgets[sub.budgetKey || id] || 0;
      const report = { id, domain: sub.domain, usage: sub.usage, budget, overBudget: sub.usage > budget };
      this.emit("usage", report);
      return report;
    }

    getSubsystem(id) {
      const sub = this.subsystems.get(id);
      if (!sub) return null;
      return { id, domain: sub.domain, budgetKey: sub.budgetKey || id, budget: this.budgets[sub.budgetKey || id] || 0, usage: sub.usage, priority: sub.priority };
    }

    getBudgets() { return Object.assign({}, this.budgets); }
    getDomainBudgets() { return Object.assign({}, this.domainBudgets); }
    getMaxStableBudget() { return clamp(safeNumber(this.options.budgetRatio, 0.5), 0.05, 0.5); }
    getDomainShare(domainId) {
      const domain = this.domains.get(domainId);
      return domain ? domain.share : 0;
    }
    getDomainChildShare(domainId, childId) {
      const domain = this.domains.get(domainId);
      if (!domain || !Object.prototype.hasOwnProperty.call(domain.children, childId)) return 0;
      const totalWeight = Object.values(domain.children).reduce((sum, weight) => sum + weight, 0);
      return totalWeight > 0 ? domain.children[childId] / totalWeight : 0;
    }
    getMaxChildBudget(domainId, childId) {
      return this.getMaxStableBudget() * this.getDomainShare(domainId) * this.getDomainChildShare(domainId, childId);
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
        locked: !!(this.profile && this.profile.locked),
        profile: this.getProfile(), budgets: this.getBudgets(), domainBudgets: this.getDomainBudgets(),
        domains: Array.from(this.domains.values()).map(domain => ({ id: domain.id, share: domain.share, children: Object.assign({}, domain.children) })),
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
