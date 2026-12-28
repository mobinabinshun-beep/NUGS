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
  window: {}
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
assert.match(html, /NUGS-HIERARCHICAL-RTL-DRAWER-V1/, "workspace must use the hierarchical RTL drawer shell");
assert.match(html, /width:2px!important/, "collapsed drawer access rail must remain two pixels wide");
assert.match(html, /right:0!important[\\s\\S]*?transform:translateX\\(105%\\)/, "drawer must enter from the right edge");
assert.match(html, /direction:rtl!important/, "drawer content must use RTL layout");
assert.match(html, /Hover opens each drawer level/, "drawer levels must support hover opening");
assert.match(html, /Exclusive siblings at each level/, "only one drawer path may remain open at each level");
assert.match(html, /if\\(oldRail\\)oldRail\\.remove\\(\\)/, "vertical category rail must be removed from the live interface");
assert.match(html, /drawer\.append\(projectExport\)/, "project and export commands must be inside the drawer");
assert.match(html, /drawer\.append\(d\)[\\s\\S]*?drawerTimeline/, "timeline controls must be relocated into the drawer");
assert.match(html, /option value="en" disabled>English — در دست توسعه/ , "incomplete English localization must not be selectable");
assert.match(html, /option value="nl" disabled>Nederlands — در دست توسعه/, "incomplete Dutch localization must not be selectable");
assert.match(html, /aria-expanded/, "the drawer toggle must expose its expanded state");
assert.match(html, /id="sessionInfo"/, "session and privacy guidance must be collapsible");
assert.doesNotMatch(html, /const sound=document\.createElement/, "non-operational sound roadmap must not appear as an interactive tool");
assert.doesNotMatch(html, /const advanced=document\.createElement/, "placeholder 3D model panel must not appear as an operational tool");
console.log('Studio project restore/import/session privacy validation: PASS');
