'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('studio/index.html', 'utf8');
const cacheStart = html.indexOf('const IMAGE_CACHE_LIMIT=64,PIXEL_IMAGE_CACHE_LIMIT=24,IMAGE_CACHE_PIXEL_BUDGET=64000000,PIXEL_CACHE_PIXEL_BUDGET=16000000;');
const cacheEnd = html.indexOf('const clone=', cacheStart);
assert(cacheStart >= 0 && cacheEnd > cacheStart, 'pixel-budgeted image cache helpers must remain isolated');
const cacheSource = html.slice(cacheStart, cacheEnd);
const cacheContext = { imageCache: new Map(), pixelImageCache: new Map() };
vm.createContext(cacheContext);
const cacheConfig = vm.runInContext(cacheSource + '\n({ IMAGE_CACHE_LIMIT, PIXEL_IMAGE_CACHE_LIMIT, IMAGE_CACHE_PIXEL_BUDGET, PIXEL_CACHE_PIXEL_BUDGET })', cacheContext);
assert.equal(cacheConfig.IMAGE_CACHE_LIMIT, 64);
assert.equal(cacheConfig.PIXEL_IMAGE_CACHE_LIMIT, 24);
assert.equal(cacheConfig.IMAGE_CACHE_PIXEL_BUDGET, 64000000);
assert.equal(cacheConfig.PIXEL_CACHE_PIXEL_BUDGET, 16000000);
for (let i = 0; i < 70; i++) cacheContext.cacheImage('image-' + i, { id: i });
assert.equal(cacheContext.imageCache.size, 64, 'source image cache must stay bounded by entry count');
assert.equal(cacheContext.imageCache.has('image-0'), false, 'least recently used source image must be evicted');
cacheContext.cacheImage('image-6', { id: 'refreshed' });
assert.equal(cacheContext.imageCache.has('image-6'), true, 'recently used source image must be retained');
cacheContext.imageCache.clear();
for (let i = 0; i < 3; i++) cacheContext.cacheImage('large-' + i, { naturalWidth: 6000, naturalHeight: 6000 });
assert.equal(cacheContext.imageCache.size, 1, 'decoded source images must be evicted to respect the pixel budget');
assert.equal(cacheContext.imageCache.has('large-2'), true, 'the newest source image must survive pixel-budget eviction');
for (let i = 0; i < 30; i++) cacheContext.cachePixelImage('pixel-' + i, { id: i });
assert.equal(cacheContext.pixelImageCache.size, 24, 'pixel preview canvases must stay bounded by entry count');
assert.equal(cacheContext.pixelImageCache.has('pixel-0'), false, 'old pixel preview canvases must be evicted');
cacheContext.pixelImageCache.clear();
for (let i = 0; i < 3; i++) cacheContext.cachePixelImage('large-pixel-' + i, { width: 3000, height: 3000 });
assert.equal(cacheContext.pixelImageCache.size, 1, 'preview canvases must be evicted to respect their pixel budget');
cacheContext.imageCache.set('deleted-layer', { naturalWidth: 10, naturalHeight: 10 });
cacheContext.pixelImageCache.set('deleted-layer:100x100:8:6', { width: 100, height: 100 });
cacheContext.pixelImageCache.set('active-layer:100x100:8:6', { width: 100, height: 100 });
cacheContext.pruneImageCaches(new Set(['active-layer']));
assert.equal(cacheContext.imageCache.has('deleted-layer'), false, 'deleted layers must release decoded image references');
assert.equal(cacheContext.pixelImageCache.has('deleted-layer:100x100:8:6'), false, 'deleted layers must release pixel preview canvases');
assert.equal(cacheContext.pixelImageCache.has('active-layer:100x100:8:6'), true, 'active layer previews must remain cached');

const start = html.indexOf('function restoreProjectData(data){');
const end = html.indexOf('\n\nfunction choose', start);
assert(start >= 0 && end > start, 'restoreProjectData must remain an extractable, isolated function');
const implementation = html.slice(start, end);

const context = {
  camera: { x: 0, y: 0, z: 0, zoom: 1, rot: 0, rx: 0, ry: 0, rz: 0 },
  items: [{ id: 'existing', type: 'rect' }],
  fps: 30, duration: 180, frame: 0, sel: null,
  history: ['old'], future: ['old'],
  clone: value => JSON.parse(JSON.stringify(value)),
  renderLayers() {}, props() {}, render() {},
  window: {},
  imageCache: new Map(), pixelImageCache: new Map()
};
vm.createContext(context);
vm.runInContext(implementation, context);

const project = {
  format: 'NUGS-PROJECT', version: 2,
  fps: 24, duration: 120, frame: 42, selectedId: 'shape-a',
  camera: { x: 12, y: -4, zoom: 1.5 },
  bvh: { name: 'v2-motion.bvh', text: 'HIERARCHY' },
  items: [{ id: 'shape-a', type: 'rect', x: 10, y: 20, w: 30, h: 40, rot: 0, opacity: 1 }]
};
context.restoreProjectData(project);
assert.equal(context.items[0].id, 'shape-a');
assert.equal(context.fps, 24);
assert.equal(context.duration, 120);
assert.equal(context.frame, 42);
assert.equal(context.camera.x, 12);
assert.equal(context.camera.zoom, 1.5);
assert.equal(context.window._bvh.name, 'v2-motion.bvh');
assert.equal(context.sel.id, 'shape-a');
assert.equal(context.history.length, 0);
assert.equal(context.future.length, 0);

context.restoreProjectData({
  schema: 'NUGS-Studio-Project', version: 1,
  items: [{ id: 'autosave-v1', type: 'rect', x: 0, y: 0, w: 1, h: 1 }]
});
assert.equal(context.items[0].id, 'autosave-v1');
assert.equal(context.window._bvh, null, 'a project without BVH must clear stale BVH data');

context.restoreProjectData({
  app: 'NUGS Workbench', version: 1, fps: 30, duration: 90,
  items: [{ id: 'legacy-a', type: 'rect', x: 0, y: 0, w: 1, h: 1 }],
  bvh: { name: 'motion.bvh', text: 'HIERARCHY' }
});
assert.equal(context.items[0].id, 'legacy-a');
assert.equal(context.window._bvh.name, 'motion.bvh');

const before = JSON.stringify({ items: context.items, camera: context.camera, fps: context.fps });
assert.throws(() => context.restoreProjectData({
  schema: 'NUGS-Studio-Project', version: 1,
  items: [
    { id: 'duplicate', type: 'rect', x: 0, y: 0, w: 1, h: 1 },
    { id: 'duplicate', type: 'rect', x: 1, y: 1, w: 1, h: 1 }
  ]
}), /شناسه یا نوع لایه معتبر نیست/);
assert.equal(JSON.stringify({ items: context.items, camera: context.camera, fps: context.fps }), before,
  'invalid input must not partially mutate the active project');
assert.throws(() => context.restoreProjectData({
  format: 'NUGS-PROJECT', version: 99, items: []
}), /نسخهٔ پروژه پشتیبانی نمی‌شود/);

const autoStart = html.indexOf('function autosaveLocal(){');
const autoEnd = html.indexOf('\nfunction importProjectData', autoStart);
assert(autoStart >= 0 && autoEnd > autoStart, 'session autosave and cleanup functions must remain isolated');
const autoSource = html.slice(autoStart, autoEnd);
assert.match(html, /const AUTOSAVE_KEY='NUGS_STUDIO_SESSION_V1'/);
assert.match(autoSource, /sessionStorage\.setItem\(AUTOSAVE_KEY/);
assert.match(autoSource, /function clearSessionAutosave\(\)/);
assert.match(autoSource, /sessionStorage\.removeItem\(AUTOSAVE_KEY\)/);
assert.match(autoSource, /localStorage\.removeItem\(LEGACY_AUTOSAVE_KEY\)/, 'page exit must clear the NUGS-owned legacy localStorage key too');
assert.match(autoSource, /if\(autosaveTimer\)clearTimeout\(autosaveTimer\)/, 'autosave must use trailing-edge debounce');
assert.match(html, /window\.addEventListener\('pagehide',clearSessionAutosave\)/, 'page exit and refresh must clear the temporary session snapshot');
assert.doesNotMatch(html, /function flushAutosave\(\)/, 'page exit must not persist a project for a later refresh');
assert.doesNotMatch(html, /sessionStorage\.getItem\(AUTOSAVE_KEY\)/, 'Studio must never restore a project after refresh');
assert.doesNotMatch(html, /id="restoreLocal"/, 'a restore-session command must not imply persistence across refresh');
assert.match(html, /else\{playing=false;autosaveLocal\(\);return\}/, 'natural playback stop must persist only within the current session');
assert.match(html, /\$\('stop'\)\.onclick=\(\)=>\{playing=false;cancelAnimationFrame\(raf\);autosaveLocal\(\)\}/, 'manual playback stop must persist only within the current session');

let nextTimerId = 0, clearedTimers = [], scheduledTimers = new Map(), storedSession = null, removedSession = false, removedLegacy = false, pagehideHandler = null;
const autosaveContext = {
  AUTOSAVE_KEY: 'NUGS_STUDIO_SESSION_V1', LEGACY_AUTOSAVE_KEY: 'NUGS_STUDIO_AUTOSAVE_V1', autosaveTimer: 0, items: [{ id: 'layer-a' }],
  setTimeout(fn, delay) { const id = ++nextTimerId; scheduledTimers.set(id, { fn, delay }); return id; },
  clearTimeout(id) { clearedTimers.push(id); scheduledTimers.delete(id); },
  sessionStorage: {
    setItem(key, value) { storedSession = { key, value }; },
    removeItem(key) { removedSession = key === 'NUGS_STUDIO_SESSION_V1'; }
  },
  localStorage: { removeItem(key) { removedLegacy = key === 'NUGS_STUDIO_AUTOSAVE_V1'; } },
  projectSnapshot() { return { items: autosaveContext.items, frame: 12 }; },
  $() { return { textContent: '' }; },
  window: { addEventListener(name, fn) { if (name === 'pagehide') pagehideHandler = fn; } }
};
vm.createContext(autosaveContext);
vm.runInContext(autoSource, autosaveContext);
autosaveContext.autosaveLocal();
const firstAutosaveTimer = autosaveContext.autosaveTimer;
autosaveContext.autosaveLocal();
assert(clearedTimers.includes(firstAutosaveTimer), 'new edits must reset the pending autosave timer');
assert.equal(scheduledTimers.size, 1, 'continuous edits must retain one pending autosave');
assert.equal([...scheduledTimers.values()][0].delay, 600, 'autosave debounce must remain 600ms');
assert.equal(typeof pagehideHandler, 'function', 'pagehide cleanup handler must be registered');
[...scheduledTimers.values()][0].fn();
assert.equal(storedSession.key, 'NUGS_STUDIO_SESSION_V1', 'autosave must remain temporary within the active tab');
assert.equal(JSON.parse(storedSession.value).frame, 12, 'session autosave must preserve the latest in-session snapshot');
pagehideHandler();
assert.equal(removedSession, true, 'pagehide/refresh must remove the temporary project snapshot');
assert.equal(removedLegacy, true, 'pagehide/refresh must remove the NUGS-owned legacy persistent snapshot');
assert.equal(autosaveContext.autosaveTimer, 0, 'pagehide cleanup must cancel pending autosave timers');
autosaveContext.items = [];
autosaveContext.autosaveLocal();
assert.equal(removedSession, true, 'empty projects must clear the session autosave');

assert.doesNotMatch(html, /sessionStorage\.getItem\(AUTOSAVE_KEY\)/);
assert.match(html, /sessionStorage\.removeItem\(AUTOSAVE_KEY\)/);
assert.match(html, /هر نشست فقط یک پروژه/);
assert.match(html, /با Refresh یا خروج از صفحه پاک می‌شود/);
assert.match(html, /فایل خروجی رمزگذاری‌شده نیست/);
assert.match(html, /try\{sessionStorage\.removeItem\(AUTOSAVE_KEY\);localStorage\.removeItem\(LEGACY_AUTOSAVE_KEY\)\}catch\(err\)\{\}/,
  'fresh Studio load must clear both NUGS-owned browser autosave keys');
assert.doesNotMatch(html, /id="clearOldAutosave"/, 'legacy cleanup must not require another scattered button');

const importStart = html.indexOf('function importProjectData(data){');
const importEnd = html.indexOf('\nfunction restoreProjectData', importStart);
assert(importStart >= 0 && importEnd > importStart, 'project replacement guard must be isolated');
const importSource = html.slice(importStart, importEnd);
const importContext = {
  items: [{ id: 'active', type: 'rect' }],
  window: { confirm: () => false },
  restoreProjectData: () => { throw new Error('cancelled replacement must not restore'); }
};
vm.createContext(importContext);
vm.runInContext(importSource, importContext);
assert.equal(importContext.importProjectData({ items: [] }), false);
importContext.window.confirm = () => true;
let restored = false;
importContext.restoreProjectData = () => { restored = true; };
assert.equal(importContext.importProjectData({ items: [] }), true);
assert.equal(restored, true);


const controlContracts = [
  ["new project control", /\$\('new'\)\.onclick=/],
  ["undo control", /\$\('undo'\)\.onclick=undo/],
  ["redo control", /\$\('redo'\)\.onclick=redo/],
  ["help control", /\$\('help'\)\.onclick=/],
  ["SVG vector export", /\$\('exportSVG'\)\.onclick=/],
  ["PNG export", /\$\('exportPNG'\)\.onclick=/],
  ["JPG export", /\$\('exportJPG'\)\.onclick=/],
  ["WebP export", /\$\('exportWEBP'\)\.onclick=/],
  ["animated SVG export", /\$\('exportAnimatedSVG'\)\.onclick=/],
  ["XML export", /\$\('exportXML'\)\.onclick=/],
  ["CSS export", /\$\('exportCSS'\)\.onclick=/],
  ["JavaScript export", /\$\('exportJS'\)\.onclick=/],
  ["HTML export", /\$\('exportHTML'\)\.onclick=/],
  ["tool search", /if\(search\)search\.addEventListener\('input'/],
  ["project drag and drop", /projectDrop\.addEventListener\('drop'/],
  ["code preview refresh", /\$\('refreshCode'\)\.onclick=/],
  ["code copy", /\$\('copyCode'\)\.onclick=/]
];
for (const [label, pattern] of controlContracts) assert.match(html, pattern, label + " must be wired");
assert.match(html, /id="exportGIF" disabled/, "GIF must not be advertised as active before an encoder exists");
assert.match(html, /id="exportVideo" disabled/, "video must not be advertised as active before a recorder exists");
assert.match(html, /function downloadProjectFile\(\)/, "canonical project download handler must remain available");
assert.match(html, /\$\('save'\)\.onclick=downloadProjectFile/, "legacy save alias must use the canonical download handler");
assert.match(html, /\$\('saveProjectFile'\)\.onclick=downloadProjectFile/, "visible save action must use the canonical download handler");
assert.match(html, /function svgOut\(animated=true\)/, "SVG export must support a static vector snapshot");
assert.match(html, /if\(animated&&keys.length>1\)/, "static SVG must omit keyframe animation");
assert.match(html, /if\(animated&&o\.path&&o\.path\.length>1\)/, "static SVG must omit path animation");
assert.match(html, /function projectXml\(/);
assert.match(html, /function projectCss\(/);
assert.match(html, /function projectJs\(/);

assert.match(html, /id="status" role="status" aria-live="polite"/, "main status must be announced to assistive technology");
assert.match(html, /id="autosaveStatus" class="pill" role="status" aria-live="polite"/, "autosave status must be announced to assistive technology");
assert.match(html, /function downloadProjectFile\(\)/, "canonical project download must have one shared handler");
assert.match(html, /document\.addEventListener\('keydown',e=>\{[\s\S]*?e\.key\.toLowerCase\(\)==='s'[\s\S]*?e\.key\.toLowerCase\(\)==='z'[\s\S]*?e\.key\.toLowerCase\(\)==='y'/, "save, undo and redo keyboard shortcuts must be wired");
assert.match(html, /if\(editing\)return/, "keyboard shortcuts must not hijack text editing controls");

assert.match(html, /class="studio-header"/, "Studio must have one compact primary header");
assert.match(html, /data-group="project"/, "project actions must be grouped together");
assert.match(html, /data-group="image"/, "image exports must be grouped together");
assert.match(html, /data-group="motion"/, "motion exports must be grouped together");
assert.match(html, /data-group="code"/, "code exports must be grouped together");
assert.match(html, /NUGS-STUDIO-DRAWER-V2/, "workspace must use the final two-level RTL drawer shell");
assert.match(html, /getElementById\(['"]nugsCategoryRail['"]\)\?\.remove\(\)/, "obsolete vertical category rail must be removed from the live DOM");
assert.match(html, /id:'catProject',title:'پروژه و خروجی',match:t=>\/بازبینی و استخراج کد\//, "code export panel must be grouped with project outputs");

assert.match(html, /#unifiedDrawer\{direction:rtl!important;text-align:right!important;right:0!important[\s\S]*?transform:translateX\(110%\)!important/, "closed drawer must slide off-canvas from the RTL right edge");
assert.match(html, /#nugsDrawerToggle\{width:36px!important;min-width:36px!important/, "drawer tab must retain a usable 36px pointer target");
assert.match(html, /#nugsDrawerToggle:before\{width:2px!important;min-width:2px!important\}/, "visible drawer edge must be at least two pixels wide");
assert.match(html, /#unifiedDrawer\{direction:rtl!important;position:fixed!important/, "drawer must overlay the canvas from the right in RTL");
assert.match(html, /#unifiedDrawer>details>\.drawer-content/, "first drawer level must contain its child panels");
assert.match(html, /#unifiedDrawer \.drawer-content>details>summary/, "second drawer level must expose its panel headings");
assert.match(html, /@media\(max-width:700px\)\{#unifiedDrawer\{top:48px!important;width:min\(410px,calc\(100vw - 38px\)\)!important/, "drawer must resize to narrow viewports");
assert.match(html, /--nugs-drawer-width:min\(420px,calc\(100vw - 42px\)\)/, "drawer width must be bounded by the available viewport");
assert.match(html, /body\.nugs-drawer-open #nugsDrawerToggle\{right:var\(--nugs-drawer-width\)!important\}/, "open drawer pull tab must sit outside the tool surface");
assert.match(html, /@media\(max-width:360px\)/, "very narrow phones must receive compact drawer controls");
assert.match(html, /const categories=\[/, "drawer categories must be built from one category registry");
assert.match(html, /const sourceSections=Array\.from\(drawer\.children\)\.filter\(node=>node\.tagName==='DETAILS'\)/, "existing tool panels must be collected directly from the drawer DOM");
assert.match(html, /\{id:'cat2D',title:'نقاشی و طراحی دوبعدی'/, "2D production tools must be the first visible workspace category");
assert.match(html, /drawer\.dataset\.visibleToolCount=String\(drawer\.querySelectorAll\('\.drawer-content button\[data-tool\]'\)\.length\)/, "drawer boot must expose a measurable count of routed canvas tools");
assert.match(html, /const setOpen=value=>\{[\s\S]*?if\(next\)cancelHoverClose\(\)[\s\S]*?document\.body\.classList\.toggle\('nugs-drawer-open',next\)/, "reopening the drawer must preserve selection and cancel stale hover-close timers");

assert.match(html, /const buckets=categories\.map/, "all drawer categories must use the same two-level container");
assert.match(html, /rootPanels\.forEach\(root=>\{[\s\S]*?rootSummary\?\.addEventListener\('pointerenter'/, "hovering a primary category must reveal its own tool groups");
assert.match(html, /summary\?\.addEventListener\('pointerenter'/, "hovering a second-level group must reveal its tools");
assert.doesNotMatch(html, /drawer\.addEventListener\('pointerover'/, "bubbling pointerover must not drive category selection");
assert.doesNotMatch(html, /drawer\.addEventListener\('pointerout'/, "pointer exit must never collapse a tool panel");
assert.match(html, /rail\.addEventListener\('pointerenter'/, "hovering the right-edge tab must open the drawer on pointer devices");
assert.doesNotMatch(html, /document\.addEventListener\('pointermove'/, "pointer movement must not drive drawer visibility");
assert.match(html, /rail\.addEventListener\('click'/, "drawer must open and close through deliberate handle activation");
assert.match(html, /Click\/touch\/keyboard activation follows the same exclusive two-level hierarchy/, "touch and keyboard activation must use the same two-level hierarchy");
assert.match(html, /drawer\.addEventListener\('click',e=>\{[\s\S]*?e\.preventDefault\(\)[\s\S]*?activateRoot\(current\)/, "click, touch and keyboard activation must open the selected drawer level without native accidental collapse");
assert.match(html, /#unifiedDrawer>details:not\(\.active-section\)>summary,[\s\S]*?display:flex!important;visibility:visible!important/, "all top-level workspace categories must remain visible and discoverable");
assert.match(html, /let pinned=false/, "explicit activation may pin the drawer while hover remains transient");
assert.match(html, /if\(drawer\.parentElement!==document\.body\)document\.body\.appendChild\(drawer\)/, "drawer must be portaled to the viewport root so grid and transformed ancestors cannot shift its fixed position");
assert.match(html, /if\(rail\.parentElement!==document\.body\)document\.body\.appendChild\(rail\)/, "drawer handle must share the viewport-root coordinate system");
assert.doesNotMatch(html, /document\.addEventListener\('pointermove'/, "pointer movement must never drive drawer visibility or category state");
assert.match(html, /drawer\.addEventListener\('pointerleave'/, "leaving the open drawer must close transient hover navigation");
assert.match(html, /transform:translate3d\(100%,0,0\)!important/, "closed drawer must move horizontally off the right viewport edge");
assert.match(html, /body\.nugs-drawer-open #unifiedDrawer\{transform:translate3d\(0,0,0\)!important\}/, "open drawer must remain anchored flush to the right viewport edge");
assert.match(html, /rail\.setAttribute\('aria-controls','unifiedDrawer'\)/, "drawer handle must expose its controlled panel");
assert.match(html, /const children=body\?Array\.from\(body\.children\)\.filter\(node=>node\.tagName==='DETAILS'\):\[\]/, "opening a category must discover its direct second-level groups without selector-scope ambiguity");
assert.match(html, /stage\.addEventListener\('pointerdown'/, "neutral canvas interaction must close unpinned navigation");
assert.match(html, /#nugsDrawerToggle:after[\s\S]*?width:32px;height:44px;display:grid;place-items:center/, "two-pixel edge rail must include a visible pull tab");
assert.doesNotMatch(html, /drawer\.addEventListener\('pointerout'/, "moving from a category heading to its tools must not close the panel");
assert.match(html, /const primary=buckets\.find\(x=>x\.id==='cat2D'\)/, "2D tools must be immediately discoverable");
assert.match(html, /if\(primary\)\{[\s\S]*?activateRoot\(primary\.node\)[\s\S]*?firstGroup\.open=true/, "the 2D category and its first tool group must activate by default");
assert.match(html, /addPanel\(buckets\.find\(x=>x\.id==='catMotion'\),'timelinePanel'/, "timeline controls must be moved into the motion drawer");
assert.match(html, /addPanel\(project,'projectSession','نشست و حریم خصوصی'/, "session guidance must be inside the project drawer");
assert.match(html, /#nugsCategoryRail,#nugsDrawerBackdrop,#nugsDrawerClose\{display:none!important\}/, "the vertical category rail must not appear in the workspace");
assert.match(html, /body>#studioCommandBar,body>#sessionInfo\{display:none!important\}/, "command rows are hidden only at their original top-level location");

assert.match(html, /option value="en" disabled>English — در دست توسعه/ , "incomplete English localization must not be selectable");
assert.match(html, /option value="nl" disabled>Nederlands — در دست توسعه/, "incomplete Dutch localization must not be selectable");
assert.match(html, /aria-expanded/, "the drawer toggle must expose its expanded state");
assert.match(html, /id="sessionInfo"/, "session and privacy guidance must be collapsible");
assert.doesNotMatch(html, /const sound=document\.createElement/, "non-operational sound roadmap must not appear as an interactive tool");
assert.doesNotMatch(html, /const advanced=document\.createElement/, "placeholder 3D model panel must not appear as an operational tool");

assert.match(html, /data-tool="pixel"/, "pixel pencil must be exposed as a real canvas tool");
assert.match(html, /data-tool="pixel-eraser"/, "pixel eraser must be exposed as a real canvas tool");
assert.match(html, /data-tool="fill"/, "shape fill tool must be wired");
assert.match(html, /data-tool="picker"/, "canvas color sampler must be wired");
assert.match(html, /function pixelPoint\(p\)/, "pixel tools must snap to a configurable pixel grid");
assert.match(html, /id="pixelSize"/, "pixel cell size must be configurable");
assert.match(html, /id="pixelGrid"/, "pixel grid overlay must be user-controlled");
assert.match(html, /id="importImage"/, "local raster image import must be available");
assert.match(html, /file\.size>12\*1024\*1024/, "raster import must enforce a bounded file size");
assert.match(html, /id="pixelizeImage"/, "selected image must support pixel-art conversion");
assert.match(html, /id="restoreImage"/, "pixel-art preview must be reversible to the source image");
assert.match(html, /colorLevels/, "pixel-art image conversion must expose color quantization");
assert.match(html, /o\.type==='pixel'\|\|o\.type==='pixel-eraser'/, "pixel strokes must be rendered from editable project data");
assert.match(html, /o\.type==='image'&&o\.imageData/, "imported images must remain editable project layers");
assert.match(html, /image-rendering=\"pixelated\"/, "SVG export must preserve pixel-art rendering intent");
assert.match(html, /پیکسل‌آرت و تصویر/, "pixel-art and image tools must have a dedicated drawer section");
assert.match(html, /پیکسل‌آرت و تصویر/.test(html) ? /cat2D/ : /$^/, "pixel-art section must be grouped under the 2D workspace");
assert.match(html, /تصویر وارد شد/, "image import must report its actual result");

assert.match(html, /im\.naturalWidth\*im\.naturalHeight>40000000/, "image import must bound decoded pixel dimensions");
assert.match(html, /e\.clientX-rect\.left/, "color sampling must follow the visible canvas coordinate, including camera transforms");

assert.match(html, /نمایش پیکسل‌آرت با کاهش وضوح و کوانتیزه‌کردن رنگ فعال شد/, "pixel-art conversion must report its active processing mode");


assert.match(html, /id="brushBlend"/, "brush and layer blend mode must be configurable");
assert.match(html, /id="brushStabilizer"/, "freehand brush stabilizer must be configurable");
assert.match(html, /ctx\.globalCompositeOperation=o\.blendMode/, "selected blend mode must affect layer rendering");
assert.match(html, /p=stabilizeStrokePoint\(p\)/, "freehand strokes must pass through the stabilizer");
const stabilizerStart = html.indexOf("function stabilizeStrokePoint(p){");
const stabilizerEnd = html.indexOf("\n$('importImage')", stabilizerStart);
assert(stabilizerStart >= 0 && stabilizerEnd > stabilizerStart, "stabilizer helper must remain isolated");
const stabilizerContext = { draw: { last: { x: 0, y: 0 } }, $: id => ({ value: id === 'brushStabilizer' ? 3 : 0 }) };
vm.createContext(stabilizerContext);
vm.runInContext(html.slice(stabilizerStart, stabilizerEnd), stabilizerContext);
assert.deepEqual(JSON.parse(JSON.stringify(stabilizerContext.stabilizeStrokePoint({ x: 8, y: 4 }))), { x: 2, y: 1 },
  "stabilizer must dampen pointer movement using the configured strength");

const pixelStart = html.indexOf("function pixelPoint(p){");
const pixelEnd = html.indexOf("\n$('importImage')", pixelStart);
assert(pixelStart >= 0 && pixelEnd > pixelStart, "pixel snapping helper must remain isolated");
const pixelContext = { $: id => ({ value: id === 'pixelSize' ? 8 : 1 }) };
vm.createContext(pixelContext);
vm.runInContext(html.slice(pixelStart, pixelEnd), pixelContext);
assert.deepEqual(JSON.parse(JSON.stringify(pixelContext.pixelPoint({ x: 17, y: 25 }))), { x: 20, y: 28 },
  "pixel coordinates must snap to the center of the configured cell");


const symmetryStart = html.indexOf('function mirroredStrokePaths(');
const symmetryEnd = html.indexOf("\nfunction drawObject(", symmetryStart);
assert(symmetryStart >= 0 && symmetryEnd > symmetryStart, 'mirroredStrokePaths must remain a standalone geometry helper');
const symmetryContext = {};
vm.createContext(symmetryContext);
vm.runInContext(html.slice(symmetryStart, symmetryEnd), symmetryContext);
const stroke = [{ x: 100, y: 50 }, { x: 120, y: 80 }];
const noMirror = symmetryContext.mirroredStrokePaths(stroke, 1000, 500, false, false);
const mirrorX = symmetryContext.mirroredStrokePaths(stroke, 1000, 500, true, false);
const mirrorY = symmetryContext.mirroredStrokePaths(stroke, 1000, 500, false, true);
const mirrorBoth = symmetryContext.mirroredStrokePaths(stroke, 1000, 500, true, true);
assert.equal(noMirror.length, 1, 'symmetry disabled must preserve one stroke');
assert.equal(mirrorX.length, 2, 'horizontal symmetry must create two strokes');
assert.equal(mirrorY.length, 2, 'vertical symmetry must create two strokes');
assert.equal(mirrorBoth.length, 4, 'dual-axis symmetry must create four strokes');
assert.deepEqual(JSON.parse(JSON.stringify(mirrorX[1][0])), { x: 900, y: 50 });
assert.deepEqual(JSON.parse(JSON.stringify(mirrorY[1][0])), { x: 100, y: 450 });
assert.deepEqual(JSON.parse(JSON.stringify(mirrorBoth[3][0])), { x: 900, y: 450 });
assert(html.includes("o.mirrorX=!!$('brushMirrorX')?.checked"), 'horizontal symmetry setting must be persisted on each new stroke');
assert(html.includes("o.mirrorY=!!$('brushMirrorY')?.checked"), 'vertical symmetry setting must be persisted on each new stroke');
assert.match(html, /id="brushMirrorX"/);
assert.match(html, /id="brushMirrorY"/);
assert.match(html, /mirroredStrokePaths\(draw\.points,c\.width,c\.height/, 'brush and pixel symmetry must be visible during live drawing preview');

assert.match(html, /id="brushPressure"/, 'pressure-sensitive stylus input must be configurable');
assert.match(html, /p\.pressure=e\.pressure>0\?e\.pressure:\.5/, 'pointer pressure must be retained for editable strokes');
assert.match(html, /function drawPressureStroke\(/, 'variable-width pressure stroke renderer must exist');
assert.match(html, /o\.pressureEnabled!==false/, 'pressure behavior must be persisted per stroke');
assert.match(html, /id="layerOpacity"/, 'selected layer opacity must be editable');
assert.match(html, /id="layerBlend"/, 'selected layer blend mode must be editable');
assert.match(html, /id="renameLayer"/, 'layer renaming must be wired');
assert.match(html, /id="moveLayerUp"/, 'layer ordering controls must be wired');
assert.match(html, /imageAdjustGroup\.id='imageAdjustments'/, 'non-destructive image adjustments must be exposed');
assert.match(html, /ctx\.filter='brightness\('/, 'image adjustment values must affect the rendered image');
assert.match(html, /id="resetImageAdjustments"/, 'image adjustments must be reversible');
assert.match(html, /audioWorkbench\.id='audioWorkbench'/, 'audio generation must be an operational workbench');
assert.match(html, /function scheduleTone\(/, 'procedural audio synthesis must have an executable tone scheduler');
assert.match(html, /function wavBlob\(/, 'audio export must encode a WAV file');
assert.match(html, /id="audioExport"/, 'WAV export control must be connected');
assert.match(html, /id="ttsSpeak"/, 'speech preview must be connected');
assert.match(html, /id="meshExtrude"/, 'mesh face extrusion must be exposed');
assert.match(html, /id="meshSubdivide"/, 'mesh face subdivision must be exposed');
assert.match(html, /id="meshMoveVertex"/, 'mesh vertex editing must be exposed');
assert.match(html, /function commitMesh\(/, 'mesh operations must update the active project layer');
assert.match(html, /NUSpatialCore\.extrudeFace/, 'mesh extrusion must use the shared spatial core');
assert.match(html, /NUSpatialCore\.subdivideFace/, 'mesh subdivision must use the shared spatial core');
assert.match(html, /NUSpatialCore\.moveVertex/, 'vertex editing must use the shared spatial core');
assert.match(html, /\[spatial,'cat3D'\]/, 'spatial editor must survive final drawer reconstruction');
assert.match(html, /\[cameraTools,'cat3D'\]/, 'camera controls must survive final drawer reconstruction');
assert.match(html, /\[layerTools,'catLayers'\]/, 'layer relationship controls must survive final drawer reconstruction');
assert.match(html, /\[palette,'cat2D'\]/, 'palette controls must survive final drawer reconstruction');
assert.match(html, /\[codeWorkbench,'catProject'\]/, 'code export workbench must survive final drawer reconstruction');
assert.match(html, /\[audioWorkbench,'catAudio'\]/, 'audio workbench must survive final drawer reconstruction');
assert.match(html, /id:'catAudio',title:'صدا و رسانه'/, 'audio must have a discoverable top-level drawer category');
assert.match(html, /drawer.setAttribute\('dir','rtl'\)/, 'the drawer must use real RTL direction');
assert.match(html, /const rootPanels=buckets.map\(bucket=>bucket.node\)/, 'all primary tool categories must remain visible in the unified drawer');
assert.match(html, /const activateRoot=root=>/, 'hovering a primary category must reveal its own tool groups');
assert.match(html, /panel.classList.toggle\('active-section',active\)/, 'active drawer category must be explicitly tracked');
assert.match(html, /#unifiedDrawer>details\{display:block!important;visibility:visible!important\}/, 'primary drawer categories must never be hidden');
assert.match(html, /#unifiedDrawer>details\[open\]>.drawer-content\{display:flex!important\}/, 'opening a category must reveal its actual controls');
assert.match(html, /#nugsDrawerToggle:before\{width:2px!important;min-width:2px!important\}/, 'drawer edge indicator must remain at least 2px while the handle remains usable');
assert.match(html, /#unifiedDrawer\{direction:rtl!important;text-align:right!important;right:0!important/, 'drawer must overlay the canvas on the right in RTL');

assert.match(html, /body>#studioCommandBar,body>#sessionInfo\{display:none!important\}/, 'project commands must be hidden only while they are direct body children, then remain visible after drawer routing');
assert.doesNotMatch(html, /#studioCommandBar,#sessionInfo\{display:none!important\}/, 'drawer-routed project commands must not remain globally hidden');
assert.match(html, /body>#studioCommandBar\{display:none!important\}/, 'project command bar is hidden only before it is moved into the drawer');
assert.match(html, /body>#sessionInfo\{display:none!important\}/, 'session information is hidden only at its original top-level location');
assert.doesNotMatch(html, /\n#studioCommandBar\{display:none!important\}/, 'project command bar must not have a global hidden rule');
assert.doesNotMatch(html, /\n#sessionInfo\{display:none!important\}/, 'session information must not have a global hidden rule');


const spatialSource = fs.readFileSync('src/spatial/nu-spatial-core.js', 'utf8');
const spatialContext = { window: {} };
vm.createContext(spatialContext);
vm.runInContext(spatialSource, spatialContext);
const spatial = spatialContext.window.NUSpatialCore;
const volume = spatial.create('volume');
assert.equal(volume.faces.length, 6, 'volume primitive must be a closed six-face mesh');
assert.equal(spatial.validate(volume).valid, true, 'base volume topology must validate');
for (let faceIndex = 0; faceIndex < volume.faces.length; faceIndex++) {
  const extruded = spatial.extrudeFace(volume, faceIndex, 1.25);
  assert.equal(extruded.validation.valid, true, 'extruded mesh must validate');
  assert.equal(extruded.entity.vertices.length, 12, 'extrusion must duplicate the selected face vertices');
  assert.equal(extruded.entity.faces.length, 10, 'extrusion must replace the selected face with side faces and a cap');
  assert.equal(extruded.entity.faces[extruded.extrudedFaceIndex].length, 4, 'extrusion cap must remain addressable');
  const edgeUse = new Map();
  for (const face of extruded.entity.faces) {
    for (let i = 0; i < face.length; i++) {
      const a = face[i], b = face[(i + 1) % face.length];
      const key = a < b ? a + ':' + b : b + ':' + a;
      edgeUse.set(key, (edgeUse.get(key) || 0) + 1);
    }
  }
  assert([...edgeUse.values()].every(count => count === 2), 'extrusion must leave a closed manifold cube for every face direction');
}
const extruded = spatial.extrudeFace(volume, 1, 1.25);
const subdivided = spatial.subdivideFace(extruded.entity, 0);
assert.equal(subdivided.validation.valid, true, 'subdivided mesh must validate');
assert.equal(subdivided.entity.vertices.length, 13, 'subdivision must add a center vertex');
const moved = spatial.moveVertex(subdivided.entity, 0, [-1.2, -1, -1]);
assert.equal(moved.validation.valid, true, 'vertex movement must preserve valid indices');
assert.throws(() => spatial.extrudeFace(volume, 99, 1), /Face index does not exist/);
assert.throws(() => spatial.moveVertex(volume, 99, [0, 0, 0]), /Vertex index does not exist/);



assert.match(html, /let timelineSignature=''/, 'timeline DOM must retain a structural render signature');
assert.match(html, /if\(signature!==timelineSignature\)/, 'timeline tracks must rebuild only when layer/keyframe structure changes');
assert.match(html, /dataset\.role='playhead'/, 'timeline playhead must update independently of track reconstruction');

assert.match(html, /function zipCrc32\(bytes\)/, 'ZIP CRC-32 helper must be present');
assert.match(html, /function zipBytes\(entries\)/, 'ZIP packaging must use a single archive builder');
assert.match(html, /data-bundle-format="nugs"/, 'bundle must preserve the editable NUGS project');
for (const format of ['svg','png','jpg','webp','animated-svg','xml','css','js','html']) {
  assert(html.includes('data-bundle-format="'+format+'"'), 'bundle must expose '+format);
}
assert.match(html, /projectExportBundle/, 'multi-format export must live inside the existing project drawer');
assert.match(html, /projectSnapshot\(\)/, 'editable project output must come from the authoritative project snapshot');

const zipStart = html.indexOf('function zipCrc32(bytes){');
const zipEnd = html.indexOf("\nconst bundlePanel=", zipStart);
assert(zipStart >= 0 && zipEnd > zipStart, 'ZIP helpers must remain independently testable');
const zipContext = { TextEncoder, Uint8Array, DataView };
vm.createContext(zipContext);
vm.runInContext(html.slice(zipStart, zipEnd), zipContext);
const sampleBytes = new TextEncoder().encode('123456789');
assert.equal(zipContext.zipCrc32(sampleBytes), 0xcbf43926, 'CRC-32 must match the standard test vector');
const archiveBytes = zipContext.zipBytes([{ name: 'sample.txt', data: sampleBytes }]);
const archiveView = new DataView(archiveBytes.buffer, archiveBytes.byteOffset, archiveBytes.byteLength);
assert.equal(archiveView.getUint32(0, true), 0x04034b50, 'ZIP local file header signature must be valid');
const centralOffset = archiveView.getUint32(archiveBytes.length - 22 + 16, true);
assert.equal(archiveView.getUint32(centralOffset, true), 0x02014b50, 'ZIP central directory signature must be valid');
assert.equal(archiveView.getUint32(archiveBytes.length - 22, true), 0x06054b50, 'ZIP end-of-central-directory signature must be valid');

console.log('Studio project restore/import/session privacy validation: PASS');

const resizeStart = html.indexOf('function selectionResizeState(');
const resizeEnd = html.indexOf('\nfunction selectionHandles()', resizeStart);
assert(resizeStart >= 0 && resizeEnd > resizeStart, 'selection resize geometry must remain independently testable');
const resizeContext = {};
vm.createContext(resizeContext);
vm.runInContext(html.slice(resizeStart, resizeEnd), resizeContext);
assert.deepEqual(JSON.parse(JSON.stringify(resizeContext.selectionResizeState({w:100,h:80},{x:1,y:1},{x:80,y:70}))),{w:130,h:110,dx:15,dy:15});
assert.deepEqual(JSON.parse(JSON.stringify(resizeContext.selectionResizeState({w:100,h:80},{x:0,y:-1},{x:30,y:-60}))),{w:100,h:100,dx:0,dy:-10});
assert.match(html,/function selectedHandleAt\(p,o\)/);
assert.match(html,/function drawSelectionOverlay\(\)/);
assert.match(html,/kind:'rotate'/);
assert.match(html,/draw\.transform/);

const cropStart = html.indexOf('function normalizeImageCrop(crop){');
const cropEnd = html.indexOf('\nfunction drawObject(', cropStart);
assert(cropStart >= 0 && cropEnd > cropStart, 'image crop normalization must remain independently testable');
const cropContext = {};
vm.createContext(cropContext);
vm.runInContext(html.slice(cropStart, cropEnd), cropContext);
assert.deepEqual(JSON.parse(JSON.stringify(cropContext.normalizeImageCrop({left:.2,top:.1,right:.15,bottom:.05}))), {left:.2,top:.1,right:.15,bottom:.05});
assert.deepEqual(JSON.parse(JSON.stringify(cropContext.normalizeImageCrop({left:1,top:-1,right:.8,bottom:.8}))), {left:.45,top:0,right:.45,bottom:.45});
assert.match(html, /id="applyImageCrop"/, 'image crop must have an explicit apply action');
assert.match(html, /id="resetImageCrop"/, 'image crop must be reversible');
assert.match(html, /ctx\.clip\(\);ctx\.drawImage\(source,-s\.w\/2,-s\.h\/2,s\.w,s\.h\)/, 'image crop must clip the existing source without rewriting imageData');
assert.match(html, /clip-path=\"url\(#'\+id\+'\)\"/, 'SVG export must preserve non-destructive image clipping');
assert.match(html, /sel\.crop=crop/, 'crop settings must be persisted on the existing image layer');
assert.match(html, /delete sel\.crop/, 'crop reset must remove only the crop metadata');


const canonicalDrawerShell = html.slice(html.lastIndexOf('/* NUGS-OPERATIONAL-SHELL-002'));
const finalDrawerGeometry = canonicalDrawerShell.slice(canonicalDrawerShell.lastIndexOf('/* NUGS-STUDIO-CANONICAL-SHELL-2026-12-31'));
assert.match(canonicalDrawerShell, /#unifiedDrawer\{position:fixed!important;z-index:1002!important;top:var\(--nugs-header-height\)!important;right:0!important;left:auto!important/,
  'canonical drawer must be fixed to the viewport right edge, never centered in the canvas');
assert.match(canonicalDrawerShell, /transform:translate3d\(100%,0,0\)!important;visibility:hidden!important;pointer-events:none!important/,
  'closed navigation must be fully outside the viewport and non-interactive');
assert.match(canonicalDrawerShell, /body\.nugs-drawer-open #unifiedDrawer\{transform:translate3d\(0,0,0\)!important;visibility:visible!important;pointer-events:auto!important/,
  'opening navigation must reveal the right-edge overlay without moving the canvas');
assert.match(canonicalDrawerShell, /#unifiedDrawer>details\.active-section>\.drawer-content\{display:flex!important/,
  'only the active first-level category may reveal its second level');
assert.match(canonicalDrawerShell, /#unifiedDrawer \.drawer-content>details\[open\]>\.drawer-content\{display:flex!important/,
  'only the selected second-level subgroup may reveal its tools');
assert.match(canonicalDrawerShell, /body\.nugs-drawer-open #nugsDrawerToggle\{right:var\(--nugs-drawer-width\)!important\}/,
  'the accessible tab must remain outside the open drawer on its exposed edge');
assert.match(canonicalDrawerShell, /#nugsDrawerToggle\{display:block!important;position:fixed!important;z-index:1004!important;top:calc\(var\(--nugs-header-height\) \+ 12px\)!important;right:0!important;left:auto!important;bottom:auto!important;width:36px!important;min-width:36px!important;height:68px!important;min-height:68px!important;padding:0!important;margin:0!important;transform:none!important;/,
  'the pull tab must sit near the right header edge, not float at viewport center');
assert.doesNotMatch(canonicalDrawerShell, /#nugsDrawerToggle\{[^}]*top:50%!important/,
  'the canonical pull tab must not be vertically centered over the canvas');
assert.match(canonicalDrawerShell, /#nugsDrawerToggle:before\{content:"";position:absolute;top:0;bottom:0;right:0;width:2px!important/,
  'the exposed edge rail must remain visually two pixels');
assert.match(canonicalDrawerShell, /#nugsCategoryRail,#nugsDrawerBackdrop,#nugsDrawerClose\{display:none!important\}/,
  'no parallel category rail or backdrop may occupy the canvas');
assert.doesNotMatch(html, /drawer\.addEventListener\('focusin'/,
  'keyboard focus alone must not unexpectedly open the drawer');
assert.doesNotMatch(html, /drawer\.addEventListener\('focusout'/,
  'moving keyboard focus must not unexpectedly close the drawer');
assert.match(html, /const setOpen=value=>\{\s*const next=!!value;\s*if\(next\)cancelHoverClose\(\);\s*if\(next\)\{[\s\S]*?const active=rootPanels\.find\(panel=>panel\.open\)\|\|rootPanels\[0\];[\s\S]*?document\.body\.classList\.toggle\('nugs-drawer-open',next\);/,
  'open/close must preserve selection and cancel stale hover-close timers');
assert.match(html, /activateRoot\(found\.root\)/,
  'search navigation must use the same exclusive first-level selection path');

const railEnter=html.indexOf("rail.addEventListener('pointerenter'");
const railLeave=html.indexOf("rail.addEventListener('pointerleave'",railEnter);
const drawerLeave=html.indexOf("drawer.addEventListener('pointerleave'",railLeave);
assert(railEnter>=0&&railLeave>railEnter&&drawerLeave>railLeave,'hover open/close handlers must be attached to the right-edge rail and drawer');
assert(html.slice(railLeave,drawerLeave).includes("if(!drawer.matches(':hover'))scheduleHoverClose()"),
  'leaving the exposed tab must defer close while the drawer animates under the pointer');
assert(html.slice(drawerLeave,drawerLeave+650).includes("if(!pinned)scheduleHoverClose()"),
  'leaving the drawer surface must defer closing a transient hover-open drawer');
assert.match(html,/const scheduleHoverClose=\(\)=>\{[\s\S]*?setTimeout\(\(\)=>\{[\s\S]*?!pinned&&!drawer\.matches\(':hover'\)&&!rail\.matches\(':hover'\)/,
  'hover close must wait for the pointer handoff and respect the pinned state');
assert.match(html,/drawer\.addEventListener\('pointerenter',e=>cancelHoverClose\(\)\)/,
  'entering the sliding drawer must cancel a pending hover close');
assert.match(html,/rail\.addEventListener\('click',e=>\{\s*const touchOrKeyboard=e\.detail===0\|\|lastActivationPointer==='touch';\s*pinned=!pinned;/,
  'mouse, touch and keyboard handle activation must pin or dismiss the drawer correctly');
assert(html.includes("const commandBar=document.getElementById('studioCommandBar')")&&html.includes("commandBar.remove()"),
  'project and export commands must be moved into the project drawer');
assert(html.includes(".stage>.panel:not(.viewport),.stage>.timeline{display:none!important}"),
  'the canvas stage must not be crowded by permanent side panels or a timeline');
assert(["id:'cat2D'","id:'catLayers'","id:'catMotion'","id:'cat3D'","id:'catAudio'","id:'catProject'","id:'catView'"].every(id=>html.includes(id)),
  'all production domains must remain reachable through the one canonical drawer');

assert(html.includes('قلم حرفه‌ای و تقارن|کتابخانهٔ نمونه‌ها|پیکسل‌آرت و تصویر|برش غیرمخرب تصویر|پالت رنگ'), 'professional brush and image crop groups must route into the 2D production category');
assert.match(html, /data-tool="bucket"/, 'contiguous canvas bucket must be exposed as a real drawing tool');
assert.match(html, /id="bucketTolerance"/, 'bucket boundary tolerance must be adjustable');
assert.match(html, /else if\(tool==='bucket'\)\{bucketFillAt\(e\)\}/, 'bucket activation must invoke the canvas flood-fill pipeline');
const bucketStart=html.indexOf('function floodFillImageData(');
const bucketEnd=html.indexOf('\nfunction bucketFillAt(',bucketStart);
assert(bucketStart>=0&&bucketEnd>bucketStart,'flood-fill pixel algorithm must remain independently testable');
const bucketContext={Uint8ClampedArray,Uint8Array,Int32Array,Math};
vm.createContext(bucketContext);
vm.runInContext(html.slice(bucketStart,bucketEnd),bucketContext);
const width=5,height=5,source=new Uint8ClampedArray(width*height*4);
for(let y=0;y<height;y++)for(let x=0;x<width;x++){const i=(y*width+x)*4;if(x===2){source[i]=0;source[i+1]=0;source[i+2]=0;source[i+3]=255}else{source[i]=255;source[i+1]=255;source[i+2]=255;source[i+3]=255}}
const filled=bucketContext.floodFillImageData(source,width,height,0,0,[255,0,0,255],0);
assert.equal(filled.count,10,'contiguous fill must stop at a hard boundary');
assert.deepEqual(Array.from(filled.data.slice(0,4)),[255,0,0,255]);
assert.deepEqual(Array.from(filled.data.slice(8,12)),[0,0,0,0],'pixels outside the connected region must remain transparent');
const softSource=new Uint8ClampedArray([200,200,200,255,210,210,210,255,0,0,0,255]);
const softFill=bucketContext.floodFillImageData(softSource,3,1,0,0,[1,2,3,255],10);
assert.equal(softFill.count,2,'adjustable tolerance must include near-matching anti-aliased pixels without crossing a larger color edge');
assert.deepEqual(Array.from(softFill.data.slice(8,12)),[0,0,0,0]);
assert.match(html,/layer\.imageData=worldLayerCanvas\.toDataURL\('image\/png'\)/,'bucket output must be stored as an editable project image layer');
assert.match(html,/worldContext\.scale\(1\/camera\.zoom,1\/camera\.zoom\)/,'bucket output must compensate for the current canvas camera transform');

assert.match(html,/function projectMeshVertex\(vertex,scale,view\)/,'mesh viewport must use a real XYZ camera projection');
assert.match(html,/sort\(\(a,b\)=>b\.depth-a\.depth\)/,'mesh faces must be depth-sorted for perspective rendering');
const meshProjectionStart=html.indexOf('function projectMeshVertex(');
const meshProjectionEnd=html.indexOf('\nfunction worldLayer(',meshProjectionStart);
assert(meshProjectionStart>=0&&meshProjectionEnd>meshProjectionStart,'mesh camera projection must remain independently testable');
const meshProjectionContext={Math};
vm.createContext(meshProjectionContext);
vm.runInContext(html.slice(meshProjectionStart,meshProjectionEnd),meshProjectionContext);
const frontVertex=meshProjectionContext.projectMeshVertex([1,0,0],100,{rx:0,ry:0});
assert.equal(frontVertex.x,100,'unrotated mesh X must preserve local scale');
assert.equal(frontVertex.y,0,'unrotated mesh Y must preserve local scale');
const rotatedVertex=meshProjectionContext.projectMeshVertex([1,0,0],100,{rx:0,ry:Math.PI/2});
assert(Math.abs(rotatedVertex.x)<1e-8,'Y camera rotation must rotate mesh X into depth');
assert.equal(rotatedVertex.depth,100,'rotated mesh vertex must expose camera-space depth');
assert(rotatedVertex.perspective<1,'vertices farther from the camera must receive perspective reduction');


/* Drawer content must be genuinely discoverable, not just an empty off-canvas shell. */
assert.match(html,/NUGS-DRAWER-CONTENT-READABILITY-003/,'the final drawer readability cascade must override conflicting legacy styles');
assert.match(html,/#unifiedDrawer>details\.active-section>\.drawer-content\{display:flex!important/,'the selected production category must visibly expose its contents');
assert.match(html,/#unifiedDrawer \.drawer-content>details\[open\]>\.drawer-content\{display:flex!important/,'the selected tool group must visibly expose its controls');
assert.match(html,/drawer\.dataset\.categoryControlCounts=buckets\.map/,'the drawer must report actual control counts for every production category');
assert.match(html,/if\(!count\)\{\s*const empty=document\.createElement\('p'\);\s*empty\.className='drawer-empty'/,'empty categories must show an honest implementation status rather than a blank drawer');
assert.match(html,/id:'cat2D'.*?id:'catLayers'.*?id:'catMotion'.*?id:'cat3D'.*?id:'catAudio'.*?id:'catProject'.*?id:'catView'/s,'the complete production hierarchy must remain in one ordered drawer');

/* Empty-state accounting must run after all late-created canonical panels are routed. */
const routedCountAt=html.indexOf("Count only after every existing dynamic workbench");
const statusPanelAt=html.indexOf("addPanel(buckets.find(x=>x.id==='catView'),'liveStatusPanel'");
const timelineRouteAt=html.indexOf("addPanel(buckets.find(x=>x.id==='catMotion'),'timelinePanel'");
const searchBindAt=html.indexOf("const search=document.getElementById('toolSearch')");
assert(routedCountAt>timelineRouteAt&&routedCountAt>statusPanelAt&&routedCountAt<searchBindAt,
  'category counts and empty states must be calculated after late workbench routing');
assert.match(html,/bucket\.body\.querySelectorAll\('\.drawer-empty'\)\.forEach\(node=>node\.remove\(\)\)/,
  'stale empty notices must be removed before final category counts');
assert(html.includes("drawer.dataset.categoryControlCounts=buckets.map(bucket=>bucket.id+':'+bucket.node.dataset.controlCount).join(',')"),
  'final counts must describe the fully populated category tree');


/* NUGS-STUDIO-CODE-FILE-EDITOR-001 — editable text-source import/export and drawer handoff regression. */
assert.match(html,/NUGS-STUDIO-CANONICAL-SHELL-2026-12-31/,'one final calm RTL shell must override historical conflicting drawer rules');
assert.match(html,/\.layout>aside\{display:none!important\}/,'legacy tool/property asides must be hidden on first paint before their controls are moved into the canonical right drawer');
assert.match(html,/hoverCloseTimer=setTimeout\(\(\)=>\{[\s\S]*?\},420\)/,'hover handoff must outlast the 240ms drawer slide animation');
assert.match(html,/lastActivationPointer==='touch'/,'touch and keyboard handle activation must be able to close a pinned drawer');
assert.match(html,/id="codeFileInput"/,'the code workbench must accept external text source files');
assert.match(html,/id="saveCodeFile"/,'edited source files must have a download action');
assert.match(html,/async function importCodeFile\(file\)/,'text file import must be handled by the canonical code workbench');
assert.match(html,/if\(file\.size>2\*1024\*1024\)/,'code import must enforce its bounded file size');
assert(html.includes("source.includes('\\0')"),'binary files must be rejected instead of treated as source text');
assert.doesNotMatch(html,/id="codePreview"[^>]*readonly/,'the source editor must be editable');
assert.match(html,/projectImportPanel/,'project and text-file drop input must be grouped under project operations');
assert.match(html,/if\(CODE_FILE_EXTENSIONS\.has\(extension\)\)/,'drag and drop must route supported text files to the code editor');
assert.match(html,/if\(extension==='nugs'\|\|extension==='json'\)/,'NUGS/JSON project files must be checked by the project importer before code fallback');
assert.match(html,/#unifiedDrawer \*,#nugsDrawerToggle,\.studio-header \*\{animation:none!important\}/,'flashing interface animations must be disabled without disabling the drawer slide transition');

const codeEditorStart=html.indexOf('const CODE_FILE_EXTENSIONS=');
const codeEditorEnd=html.indexOf('\nfunction refreshCodePreview',codeEditorStart);
assert(codeEditorStart>=0&&codeEditorEnd>codeEditorStart,'the code-file workflow must remain one isolated block in the existing editor');
const codeEditorSource=html.slice(codeEditorStart,codeEditorEnd);
const codeEditorElements={
  codePreview:{value:''},codeFileName:{value:''},codeKind:{value:'html'},codeFileStatus:{textContent:''},
  codeFileInput:{addEventListener(){}},saveCodeFile:{}
};
const codeEditorContext={
  Set,Error,$:id=>codeEditorElements[id],download(name,data,mime){codeEditorContext.lastDownload={name,data,mime}},
  msg(message){codeEditorContext.lastMessage=message}
};
vm.createContext(codeEditorContext);
const codeEditorApi=vm.runInContext(codeEditorSource+'\n({CODE_FILE_EXTENSIONS,codeFileExtension,importCodeFile,saveCodeFile})',codeEditorContext);
assert.equal(codeEditorApi.codeFileExtension('Scene.TS'),'ts','source extensions must be case-insensitive');
assert.equal(codeEditorApi.CODE_FILE_EXTENSIONS.has('html'),true);
assert.equal(codeEditorApi.CODE_FILE_EXTENSIONS.has('exe'),false);
(async()=>{
  await codeEditorApi.importCodeFile({name:'scene.ts',size:12,text:async()=> 'const answer: number = 42;'});
  assert.equal(codeEditorElements.codePreview.value,'const answer: number = 42;','imported source must populate the editable editor');
  assert.equal(codeEditorElements.codeFileName.value,'scene.ts','the imported filename must be preserved');
  codeEditorElements.codePreview.value+='\n// edited';
  codeEditorApi.saveCodeFile();
  assert.equal(codeEditorContext.lastDownload.name,'scene.ts','save must export the edited source using its selected extension');
  assert.match(codeEditorContext.lastDownload.data,/edited/,'saved source must contain the editor changes');
  await assert.rejects(()=>codeEditorApi.importCodeFile({name:'payload.exe',size:10,text:async()=> 'not source'}),/پسوند/);
  await assert.rejects(()=>codeEditorApi.importCodeFile({name:'large.js',size:2*1024*1024+1,text:async()=> ''}),/۲ مگابایت/);
  console.log('Studio code-file import/export and drawer handoff: PASS');
})().catch(error=>{console.error(error);process.exitCode=1});


// Drawer visibility regression: the canonical right drawer must reveal its active category and one group on every open path.
assert.match(html,/NUGS-DRAWER-CONTENT-VISIBILITY-001/,'the final shell must explicitly expose the two open drawer levels');
assert.match(html,/#unifiedDrawer>details\[open\]>\.drawer-content>details\[open\]>\.drawer-content\{display:flex!important/,'an opened second-level group must render its actual tools');
assert.match(html,/const active=rootPanels\.find\(panel=>panel\.open\)\|\|rootPanels\[0\]/,'opening the drawer must recover a selected root category');
assert.match(html,/if\(groups\.length&&!groups\.some\(group=>group\.open\)\)\{[\s\S]*?groups\[0\]\.open=true/,'opening the drawer must expose a second-level group when none is selected');
assert.match(html,/rootPanels\.forEach\(root=>\{[\s\S]*?rootSummary\?\.addEventListener\('pointerenter'/,'desktop category hover must remain the primary navigation gesture');
assert.match(html,/summary\?\.addEventListener\('pointerenter'/,'second-level group hover must reveal its controls');
