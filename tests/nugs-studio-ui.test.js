'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('studio/index.html', 'utf8');
const js = fs.readFileSync('studio/studio.js', 'utf8');
const css = fs.readFileSync('studio/studio.css', 'utf8');

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
assert.equal(new Set(ids).size, ids.length, 'studio/index.html must not contain duplicate IDs');
assert.match(html, /<canvas[^>]+id="view"/, 'the canonical canvas must exist');
assert.match(html, /class="layout"/, 'the canonical workspace layout must exist');

for (const token of [
  'studioGroups',
  'drawer-domain-content',
  'setDrawerOpen',
  'timelineMonitorToggle',
  'timelineMonitorClose',
  'guideCenter',
  'guideXYZ',
  'updateGuideOverlay',
  'nugsToolSettings',
  'refreshToolSettings',
  'restoreToolSettingsNodes',
  'PROJECT_LIBRARY_KEY',
  'renderProjectLibrary',
  'saveToLibrary',
  "schema:'NUGSProject/2'",
  'selectedId:sel?.id',
  'restoreAutosave(true)',
  "$('grid').addEventListener('change',render)",
  "$('onion').addEventListener('change',render)",
]) {
  assert.ok(js.includes(token), 'missing workspace feature token: ' + token);
}
assert.ok(!js.includes('nugsCategoryRail'), 'the permanent multi-button category rail must be removed');
assert.ok(js.includes("append(commandBar)"), 'project and export commands must be hosted inside the drawer');
assert.ok(js.includes('document.body.append(drawer)'), 'drawer must be mounted above the backdrop in the root layer');
assert.ok(js.includes("append(el)"), 'existing header command buttons must be moved, not recreated');
assert.ok(!js.includes('\\\\n'), 'text exports must use real newline escapes, not literal backslash-n text');

const marker = '/* NUGS 2026-12-26: canvas-first nested drawer and user-pinned monitors */';
const uxLayer = css.lastIndexOf(marker);
assert.ok(uxLayer >= 0, 'authoritative canvas-first CSS layer must exist');
const finalCss = css.slice(uxLayer);
assert.match(finalCss, /#nugsDrawerToggle\{[^}]*width:28px!important/s, 'drawer tab must have a touch-sized hit area');
assert.match(finalCss, /#nugsDrawerToggle:before\{[^}]*width:8px/s, 'visible drawer tab must remain visually slim');
assert.match(finalCss, /#unifiedDrawer details\[open\]>.drawer-content\{display:flex!important/s, 'nested drawer content must open on demand');
assert.match(finalCss, /#nugsCategoryRail\{display:none!important\}/, 'old category rail must remain hidden');
assert.match(finalCss, /\.timeline\.is-collapsed\{display:none!important\}/, 'timeline monitor must be hideable');
assert.match(finalCss, /\.project-library-item\{[^}]*display:grid!important/s, 'local project shelf must have a compact list layout');
assert.match(css, /#nugsToolSettings\{[^}]*position:fixed!important/s, 'tool inspector must float without consuming canvas layout');
assert.match(finalCss, /#nugsGuideOverlay\{[^}]*pointer-events:none!important/s, 'guide overlay must not intercept canvas input');

const cssWithoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
let depth = 0;
for (const ch of cssWithoutComments) {
  if (ch === '{') depth++;
  if (ch === '}') depth--;
  assert.ok(depth >= 0, 'CSS closing brace without matching opening brace');
}
assert.equal(depth, 0, 'CSS braces must be balanced');

console.log('NUGS Studio UI structure and canvas-first workspace contract: PASS');
