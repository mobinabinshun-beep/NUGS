'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('studio/index.html', 'utf8');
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
assert(autoStart >= 0 && autoEnd > autoStart, 'session autosave function must be isolated');
const autoSource = html.slice(autoStart, autoEnd);
assert.match(html, /const AUTOSAVE_KEY='NUGS_STUDIO_SESSION_V1'/);
assert.match(autoSource, /sessionStorage\.setItem\(AUTOSAVE_KEY/);
assert.match(autoSource, /if\(!items\.length\).*sessionStorage\.removeItem\(AUTOSAVE_KEY\)/);
assert.doesNotMatch(autoSource, /localStorage/);
assert.match(html, /sessionStorage\.getItem\(AUTOSAVE_KEY\)/);
assert.match(html, /sessionStorage\.removeItem\(AUTOSAVE_KEY\)/);
assert.match(html, /هر نشست فقط یک پروژه فعال است/);
assert.match(html, /فایل خروجی رمزگذاری‌شده نیست/);
assert.match(html, /localStorage\.removeItem\(LEGACY_AUTOSAVE_KEY\)/,
  'legacy persistent autosave must be removable only through explicit user action');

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
  ["PNG export", /\$\('exportPNG'\)\.onclick=/],
  ["JPG export", /\$\('exportJPG'\)\.onclick=/],
  ["WebP export", /\$\('exportWEBP'\)\.onclick=/],
  ["animated SVG export", /\$\('exportAnimatedSVG'\)\.onclick=/],
  ["XML export", /\$\('exportXML'\)\.onclick=/],
  ["CSS export", /\$\('exportCSS'\)\.onclick=/],
  ["JavaScript export", /\$\('exportJS'\)\.onclick=/],
  ["HTML export", /\$\('exportHTML'\)\.onclick=/],
  ["tool search", /\$\('toolSearch'\)\.addEventListener\('input'/],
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

assert.match(html, /transform:translateX\(calc\(100% - 2px\)\)/, "collapsed drawer must leave the two-pixel right edge visible");
assert.match(html, /width:18px!important/, "drawer tab must have a usable pointer target");
assert.match(html, /width:2px;min-width:2px/, "visible drawer edge must be at least two pixels wide");
assert.match(html, /#unifiedDrawer\{direction:rtl!important;position:fixed!important/, "drawer must overlay the canvas from the right in RTL");
assert.match(html, /#unifiedDrawer>details>\.drawer-content/, "first drawer level must contain its child panels");
assert.match(html, /#unifiedDrawer \.drawer-content>details>summary/, "second drawer level must expose its panel headings");
assert.match(html, /const categories=\[/, "drawer categories must be built from one category registry");
assert.match(html, /const buckets=categories\.map/, "all drawer categories must use the same two-level container");
assert.match(html, /drawer\.addEventListener\('pointerover'/, "drawer categories and panels must open on hover");
assert.match(html, /let pinned=false/, "drawer can be pinned open independently from hover");
assert.match(html, /rail\.setAttribute\('aria-controls','unifiedDrawer'\)/, "drawer handle must expose its controlled panel");
assert.match(html, /const children=\[\.\.\.active\.querySelectorAll\(':scope > \.drawer-content > details'\)\]/, "opening the drawer must restore a visible first child panel");
assert.match(html, /stage\.addEventListener\('pointerdown'/, "neutral canvas interaction must close unpinned navigation");
assert.match(html, /width:28px;height:44px;display:grid;place-items:center/, "two-pixel edge rail must include a visible pull tab");
assert.match(html, /drawer\.addEventListener\('pointerout'/, "drawer categories and panels must close on pointer exit");
assert.match(html, /const primary=buckets\.find\(x=>x\.id==='cat2D'\)/, "2D tools must be immediately discoverable");
assert.match(html, /primary\.node\.open=true/, "the 2D category must open by default");
assert.match(html, /addPanel\(buckets\.find\(x=>x\.id==='catMotion'\),'timelinePanel'/, "timeline controls must be moved into the motion drawer");
assert.match(html, /addPanel\(project,'projectSession','نشست و حریم خصوصی'/, "session guidance must be inside the project drawer");
assert.match(html, /#nugsCategoryRail,#nugsDrawerBackdrop,#nugsDrawerClose\{display:none!important\}/, "the vertical category rail must not appear in the workspace");
assert.match(html, /#studioCommandBar,#sessionInfo\{display:none!important\}/, "legacy command rows must not remain above the canvas");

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
