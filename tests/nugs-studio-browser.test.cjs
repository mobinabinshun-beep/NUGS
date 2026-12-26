'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
};

(async () => {
  const server = http.createServer((req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    if (pathname === '/favicon.ico') {
      res.writeHead(204).end();
      return;
    }
    let target = path.resolve(root, '.' + pathname);
    if (!target.startsWith(root + path.sep) && target !== root) {
      res.writeHead(403).end('Forbidden');
      return;
    }
    if (pathname.endsWith('/')) target = path.join(target, 'index.html');
    fs.readFile(target, (error, data) => {
      if (error) {
        res.writeHead(404).end('Not found');
        return;
      }
      res.writeHead(200, { 'content-type': mime[path.extname(target)] || 'application/octet-stream' });
      res.end(data);
    });
  });
  await new Promise((resolve) => server.listen(4173, '127.0.0.1', resolve));

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1365, height: 900 }, acceptDownloads: true });
  const pageErrors = [];
  const consoleErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });

  try {
    await page.goto('http://127.0.0.1:4173/studio/', { waitUntil: 'networkidle' });
    await page.locator('#view').waitFor();
    assert.equal(await page.locator('#unifiedDrawer').count(), 1, 'one canonical tool drawer');
    const duplicateIds = await page.evaluate(() => {
      const values = [...document.querySelectorAll('[id]')].map((el) => el.id);
      return [...new Set(values.filter((id, index) => values.indexOf(id) !== index))];
    });
    assert.deepEqual(duplicateIds, [], 'runtime drawer composition must not duplicate DOM IDs');
    assert.equal(await page.locator('#projectDrop').count(), 1, 'one project upload/drop target exists');
    const handle = await page.locator('#nugsDrawerToggle').boundingBox();
    const visibleHandleWidth = await page.locator('#nugsDrawerToggle').evaluate((el) => getComputedStyle(el, '::before').width);
    assert.ok(handle && handle.width >= 24 && handle.height >= 60 && visibleHandleWidth === '8px', 'drawer tab has a touch-sized hit area but a slim visible edge');
    assert.equal(await page.locator('#nugsDrawerToggle').getAttribute('aria-expanded'), 'false', 'drawer starts collapsed');
    assert.ok(await page.locator('#nugsCategoryRail').count() === 0, 'legacy category rail is absent');

    await page.locator('#nugsDrawerToggle').click();
    await page.waitForTimeout(300);
    assert.equal(await page.locator('#nugsDrawerToggle').getAttribute('aria-expanded'), 'true', 'drawer announces its open state');
    const drawerBox = await page.locator('#unifiedDrawer').boundingBox();
    assert.ok(drawerBox && drawerBox.x < 1365 && drawerBox.width > 250, 'drawer opens over the canvas');

    const design = page.locator('#unifiedDrawer > details.drawer-domain').filter({ hasText: 'طراحی و ترسیم' });
    await design.locator(':scope > summary').click();
    const tools = design.locator(':scope > .drawer-domain-content > details').filter({ hasText: 'ابزارهای طراحی' });
    await tools.locator(':scope > summary').click();
    const toolButtons = page.locator('#tools [data-tool]');
    const toolNames = await toolButtons.evaluateAll((els) => els.map((el) => el.dataset.tool));
    assert.ok(toolNames.length >= 10, 'the current tool shelf exposes its implemented tools');
    for (const name of toolNames) {
      const drawerOpen = await page.evaluate(() => document.body.classList.contains('nugs-drawer-open'));
      if (!drawerOpen) await page.locator('#nugsDrawerToggle').click();
      const button = page.locator('#tools [data-tool="' + name + '"]');
      await button.click();
      assert.ok(await button.evaluate((el) => el.classList.contains('active')), 'tool selection works: ' + name);
    }
    await page.locator('#nugsDrawerToggle').click();
    await page.locator('#tools [data-tool="brush"]').click();
    await page.locator('#nugsToolSettings').waitFor({ state: 'visible' });
    assert.ok(await page.locator('#color').evaluate((el) => !!el.closest('#nugsToolSettings')), 'brush settings move into the independent inspector');
    await page.locator('#nugsToolSettingsClose').click();
    await page.locator('#nugsToolSettings').waitFor({ state: 'hidden' });
    assert.ok(!(await page.locator('#color').evaluate((el) => !!el.closest('#nugsToolSettings'))), 'closing inspector returns controls to the drawer');
    await page.locator('#nugsDrawerToggle').click();
    await page.locator('#tools [data-tool="brush"]').click();
    await page.locator('#nugsToolSettingsPinned').check();
    await page.locator('#nugsDrawerToggle').click();
    await page.locator('#tools [data-tool="camera"]').click();
    assert.ok(await page.locator('#nugsToolSettings').isVisible(), 'pinned inspector remains visible when switching tools');
    assert.ok((await page.locator('#nugsToolSettingsContent').innerText()).includes('تنظیمات اختصاصی'), 'pinned inspector explains tools without a settings panel');
    await page.locator('#nugsToolSettingsClose').click();
    await page.locator('#nugsDrawerToggle').click();
    await page.locator('#tools [data-tool="brush"]').click();
    await page.locator('#nugsDrawerToggle').click();

    const guideGroup = page.locator('#unifiedDrawer > details.drawer-domain').filter({ hasText: 'راهنما و دقت' });
    await guideGroup.locator(':scope > summary').click();
    const blueprintSection = guideGroup.locator(':scope > .drawer-domain-content > details').filter({ hasText: 'بلوپرینت، راهنما و کنترل دقت' });
    await blueprintSection.locator(':scope > summary').click();
    const gridBefore = await page.locator('#view').evaluate((el) => el.toDataURL());
    await page.locator('#grid').uncheck();
    const gridAfter = await page.locator('#view').evaluate((el) => el.toDataURL());
    assert.notEqual(gridAfter, gridBefore, 'grid checkbox redraws the canvas immediately');
    await page.locator('#grid').check();
    await page.locator('#guideCenter').check();
    await page.locator('#guideXYZ').check();
    assert.ok((await page.locator('#nugsGuideOverlay').innerHTML()).includes('M500 0V560'), 'center guides render');
    assert.ok((await page.locator('#nugsGuideOverlay').innerHTML()).includes('>X<'), 'XYZ orientation marker renders');

    await page.locator('#nugsDrawerBackdrop').click();
    await page.locator('#timelineMonitorToggle').check();
    await page.locator('.stage .timeline').waitFor({ state: 'visible' });
    await page.locator('#timelineMonitorClose').click();
    await page.locator('.stage .timeline').waitFor({ state: 'hidden' });

    const animationGroup = page.locator('#unifiedDrawer > details.drawer-domain').filter({ hasText: 'انیمیشن و حرکت' });
    await page.locator('#nugsDrawerToggle').click();
    await animationGroup.locator(':scope > summary').click();
    const frameSettings = animationGroup.locator(':scope > .drawer-domain-content > details.drawer-subgroup').filter({ hasText: 'فریم، نرخ و پوست پیازی' });
    await frameSettings.locator(':scope > summary').click();
    await page.locator('#fps').fill('24');
    await page.locator('#fps').dispatchEvent('change');
    assert.equal(await page.locator('#fps').inputValue(), '24', 'frame-rate setting is editable in the animation domain');
    await page.locator('#onion').check();
    assert.ok(await page.locator('#onion').isChecked(), 'onion-skin monitoring can be enabled');
    await page.locator('#onion').uncheck();
    await page.locator('#fps').fill('30');
    await page.locator('#fps').dispatchEvent('change');
    await page.locator('#nugsDrawerBackdrop').click();
    const canvas = await page.locator('#view').boundingBox();
    assert.ok(canvas && canvas.width > 300, 'canvas has a usable desktop width');
    await page.mouse.move(canvas.x + canvas.width * 0.30, canvas.y + canvas.height * 0.35);
    await page.mouse.down();
    await page.mouse.move(canvas.x + canvas.width * 0.42, canvas.y + canvas.height * 0.44, { steps: 5 });
    await page.mouse.up();
    await page.waitForFunction(() => document.querySelectorAll('#layers .layer').length === 1);
    assert.equal(await page.locator('#layers .layer').count(), 1, 'drawing creates a layer even while the layer panel is collapsed');
    await page.locator('#zoomIn').click();
    await page.locator('#zoomOut').click();
    await page.locator('#zoomReset').click();
    await page.locator('#zoomIn').click();
    await page.locator('#modeCamera').click();
    await page.locator('#modeObject').click();
    for (let angle = 0; angle < 9; angle++) {
      await page.locator('#nugPad [data-angle="' + angle + '"]').click();
    }
    await page.waitForTimeout(500);
    const beforeReload = await page.locator('#view').evaluate((el) => el.toDataURL());
    const autosaved = await page.evaluate(() => JSON.parse(localStorage.getItem('NUGS_STUDIO_AUTOSAVE_V1')));
    assert.ok(autosaved && autosaved.camera && autosaved.camera.zoom > 1, 'autosave records camera state');
    assert.equal(autosaved.schema, 'NUGSProject/2', 'autosave uses project schema v2');
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.querySelectorAll('#layers .layer').length === 1);
    const afterReload = await page.locator('#view').evaluate((el) => el.toDataURL());
    assert.equal(afterReload, beforeReload, 'startup restore preserves the scene and camera view');
    await page.locator('#nugsDrawerToggle').click();
    const designGroupAfterReload = page.locator('#unifiedDrawer > details.drawer-domain').filter({ hasText: 'طراحی و ترسیم' });
    await designGroupAfterReload.evaluate((el) => { el.open = true; });
    const toolsSectionAfterReload = designGroupAfterReload.locator(':scope > .drawer-domain-content > details').filter({ hasText: 'ابزارهای طراحی' });
    await toolsSectionAfterReload.evaluate((el) => { el.open = true; });
    await page.locator('#tools [data-tool="select"]').click();
    await page.locator('#nugsToolSettings').waitFor({ state: 'visible' });
    assert.ok(await page.locator('#x').evaluate((el) => !!el.closest('#nugsToolSettings')), 'selected-object properties move into the independent inspector');
    await page.locator('#nugsToolSettingsClose').click();
    await page.locator('#nugsDrawerToggle').click();
    await page.locator('#tools [data-tool="brush"]').click();
    await page.locator('#nugsDrawerToggle').click();


    const sceneGroup = page.locator('#unifiedDrawer > details.drawer-domain').filter({ hasText: 'صحنه، لایه‌ها و ویرایش' });
    const drawerAlreadyOpen = await page.locator('body').evaluate((el) => el.classList.contains('nugs-drawer-open'));
    if (!drawerAlreadyOpen) await page.locator('#nugsDrawerToggle').click();
    assert.equal(await page.locator('body').evaluate((el) => el.classList.contains('nugs-drawer-open')), true, 'drawer is open before testing nested scene actions');
    await page.setViewportSize({ width: 1365, height: 640 });
    const drawerScroll = await page.locator('#unifiedDrawer').evaluate((el) => {
      el.scrollTop = el.scrollHeight;
      const result = { scrollHeight: el.scrollHeight, clientHeight: el.clientHeight, scrollTop: el.scrollTop };
      el.scrollTop = 0;
      return result;
    });
    assert.ok(drawerScroll.scrollHeight > drawerScroll.clientHeight && drawerScroll.scrollTop > 0, 'nested drawer remains vertically scrollable on a short desktop viewport');
    await page.setViewportSize({ width: 1365, height: 900 });
    await sceneGroup.evaluate((el) => { el.open = true; });
    const editSection = sceneGroup.locator(':scope > .drawer-domain-content > details.drawer-subgroup').filter({ hasText: 'ویرایش شیء و کلیدفریم' });
    await editSection.evaluate((el) => { el.open = true; });
    const propertiesSection = sceneGroup.locator(':scope > .drawer-domain-content > details').filter({ hasText: 'ویژگی‌های انتخاب‌شده' });
    await propertiesSection.evaluate((el) => { el.open = true; });
    await page.locator('#unifiedDrawer').evaluate((el) => { el.scrollTop = el.scrollHeight; });
    const addLayerGeometry = await page.locator('#addlayer').evaluate((el) => {
      el.scrollIntoView({ block: 'center', inline: 'center' });
      const r = el.getBoundingClientRect();
      const d = document.querySelector('#unifiedDrawer').getBoundingClientRect();
      return { button: { x: r.x, y: r.y, width: r.width, height: r.height }, drawer: { x: d.x, y: d.y, width: d.width, height: d.height }, viewport: { width: innerWidth, height: innerHeight } };
    });
    assert.ok(addLayerGeometry.button.x >= addLayerGeometry.drawer.x && addLayerGeometry.button.y >= addLayerGeometry.drawer.y && addLayerGeometry.button.x + addLayerGeometry.button.width <= addLayerGeometry.drawer.x + addLayerGeometry.drawer.width && addLayerGeometry.button.y + addLayerGeometry.button.height <= addLayerGeometry.drawer.y + addLayerGeometry.drawer.height, 'Add layer control is inside the visible drawer viewport');
    await page.locator('#addlayer').click();
    await page.waitForFunction(() => document.querySelectorAll('#layers .layer').length === 2);
    await page.locator('#unifiedDrawer').evaluate((el) => { el.scrollTop = el.scrollHeight; });
    const selectedLayerCount = await page.locator('#layers .layer.sel').count();
    const duplicateButtonState = await page.locator('#duplayer').evaluate((el) => ({ disabled: el.disabled, handler: typeof el.onclick }));
    assert.equal(selectedLayerCount, 1, 'new layer is selected before duplication');
    assert.equal(duplicateButtonState.handler, 'function', 'duplicate control has a click handler');
    await page.locator('#duplayer').click();
    await page.waitForTimeout(100);
    const afterDuplicateCount = await page.locator('#layers .layer').count();
    assert.equal(afterDuplicateCount, 3, 'duplicate control adds a second copy; state=' + JSON.stringify({ selectedLayerCount, duplicateButtonState, afterDuplicateCount }));
    assert.deepEqual(pageErrors, [], 'duplicating a layer does not throw a browser exception');
    const lockGeometry = await page.locator('#lock').evaluate((el) => {
      el.scrollIntoView({ block: 'center', inline: 'nearest' });
      const r = el.getBoundingClientRect();
      const d = document.querySelector('#unifiedDrawer').getBoundingClientRect();
      return { button: { top: r.top, bottom: r.bottom, left: r.left, right: r.right }, drawer: { top: d.top, bottom: d.bottom, left: d.left, right: d.right }, viewport: { width: innerWidth, height: innerHeight }, drawerOpen: document.body.classList.contains('nugs-drawer-open'), visible: getComputedStyle(el).visibility, display: getComputedStyle(el).display };
    });
    assert.ok(lockGeometry.drawerOpen && lockGeometry.visible === 'visible' && lockGeometry.display !== 'none' && lockGeometry.drawer.top >= 0 && lockGeometry.drawer.bottom <= lockGeometry.viewport.height && lockGeometry.drawer.left >= 0 && lockGeometry.drawer.right <= lockGeometry.viewport.width && lockGeometry.button.top >= lockGeometry.drawer.top && lockGeometry.button.bottom <= lockGeometry.drawer.bottom && lockGeometry.button.left >= lockGeometry.drawer.left && lockGeometry.button.right <= lockGeometry.drawer.right && lockGeometry.button.top >= 0 && lockGeometry.button.bottom <= lockGeometry.viewport.height && lockGeometry.button.left >= 0 && lockGeometry.button.right <= lockGeometry.viewport.width, 'lock action remains reachable inside the open, on-screen nested drawer after layer selection changes: ' + JSON.stringify(lockGeometry));
    await page.locator('#lock').click();
    await page.locator('#lock').click();
    await page.locator('#visible').click();
    await page.locator('#visible').click();
    await page.locator('#front').click();
    await page.locator('#back').click();
    await page.locator('#delete').click();
    await page.waitForFunction(() => document.querySelectorAll('#layers .layer').length === 2);
    await page.locator('#delete').click();
    await page.waitForFunction(() => document.querySelectorAll('#layers .layer').length === 1);
    const layersSection = sceneGroup.locator(':scope > .drawer-domain-content > details').filter({ hasText: 'لایه‌ها' });
    await layersSection.evaluate((el) => { el.open = true; });
    await page.locator('#unifiedDrawer').evaluate((el) => { el.scrollTop = el.scrollHeight; });
    await page.locator('#layers .layer').first().click();
    const animationGroupForKeys = page.locator('#unifiedDrawer > details.drawer-domain').filter({ hasText: 'انیمیشن و حرکت' });
    await animationGroupForKeys.evaluate((el) => { el.open = true; });
    const frameSettingsForKeys = animationGroupForKeys.locator(':scope > .drawer-domain-content > details.drawer-subgroup').filter({ hasText: 'فریم، نرخ و پوست پیازی' });
    await frameSettingsForKeys.evaluate((el) => { el.open = true; });
    await page.locator('#frame').fill('0');
    await page.locator('#frame').dispatchEvent('change');
    await page.locator('#key').click();
    await page.locator('#frame').fill('30');
    await page.locator('#frame').dispatchEvent('change');
    await page.locator('#x').fill('420');
    await page.locator('#apply').click();
    const projectGroup = page.locator('#unifiedDrawer > details.drawer-domain').filter({ hasText: 'پروژه، کتابخانه و خروجی' });
    await projectGroup.evaluate((el) => { el.open = true; });
    const quickActions = projectGroup.locator(':scope > .drawer-domain-content > details.drawer-subgroup').filter({ hasText: 'فرمان‌های سریع پروژه' });
    await quickActions.locator(':scope > summary').click();
    const xBeforeUndo = await page.locator('#x').inputValue();
    await page.locator('#undo').click();
    const xAfterUndo = await page.locator('#x').inputValue();
    assert.notEqual(xAfterUndo, xBeforeUndo, 'Undo restores the previous object property state');
    await page.locator('#redo').click();
    assert.equal(await page.locator('#x').inputValue(), xBeforeUndo, 'Redo reapplies the object property state');

    const projectDownloadPromise = page.waitForEvent('download');
    await page.locator('#save').click();
    const projectDownload = await projectDownloadPromise;
    const projectPath = path.join(require('node:os').tmpdir(), 'nugs-browser-roundtrip.nugs');
    await projectDownload.saveAs(projectPath);
    const project = JSON.parse(fs.readFileSync(projectPath, 'utf8'));
    assert.ok(Array.isArray(project.items) && project.items.length === 1, 'project export preserves the drawn layer');
    assert.ok(project.camera && project.camera.zoom > 1 && project.selectedId === project.items[0].id, 'project export preserves camera and selection state');

    const exportSubgroup = projectGroup.locator(':scope > .drawer-domain-content > details').filter({ hasText: 'ساخت، بسته‌بندی و خروجی' });
    await exportSubgroup.locator(':scope > summary').click();
    assert.equal(await page.locator('#exportGIF').isDisabled(), true, 'GIF stays disabled without an encoder');
    assert.equal(await page.locator('#exportVideo').isDisabled(), true, 'video stays disabled without an encoder');
    assert.equal(await page.locator('#exportGIF').isDisabled(), true, 'unsupported GIF is honestly disabled');
    assert.equal(await page.locator('#exportVideo').isDisabled(), true, 'unsupported video is honestly disabled');

    const pngDownloadPromise = page.waitForEvent('download');
    await page.locator('#exportPNG').click();
    const pngDownload = await pngDownloadPromise;
    const pngPath = path.join(require('node:os').tmpdir(), 'nugs-browser-export.png');
    await pngDownload.saveAs(pngPath);
    assert.ok(fs.statSync(pngPath).size > 100, 'PNG export produces non-empty data');

    for (const [id, fileName, expected] of [
      ['exportJPG', 'nugs-browser-export.jpg', null],
      ['exportWEBP', 'nugs-browser-export.webp', null],
      ['exportXML', 'nugs-browser-export.xml', '?>\n<nugs-project>'],
      ['exportJS', 'nugs-browser-export.js', '// NUGS scene data\nwindow.NUGS_PROJECT'],
      ['exportCSS', 'nugs-browser-export.css', '@keyframes nugs-layer-'],
      ['exportAnimatedSVG', 'nugs-browser-export.svg', '<svg'],
      ['exportHTML', 'nugs-browser-export.html', '<!doctype html>'],
    ]) {
      const promise = page.waitForEvent('download');
      await page.locator('#' + id).click();
      const download = await promise;
      const filePath = path.join(require('node:os').tmpdir(), fileName);
      await download.saveAs(filePath);
      const data = fs.readFileSync(filePath);
      assert.ok(data.length > 100, id + ' creates a non-empty export');
      if (expected) assert.ok(data.toString('utf8').includes(expected), id + ' emits the expected content');
    }

    const library = page.locator('#projectLibrary');
    await library.locator(':scope > summary').click();
    const projectFileDownloadPromise = page.waitForEvent('download');
    await page.locator('#saveProjectFile').click();
    const projectFileDownload = await projectFileDownloadPromise;
    assert.ok(projectFileDownload.suggestedFilename().endsWith('.nugs'), 'project library section can export a native NUGS project');
    const projectFileChooserPromise = page.waitForEvent('filechooser');
    await page.locator('#importProject').click();
    const projectFileChooser = await projectFileChooserPromise;
    await projectFileChooser.setFiles(projectPath);
    await page.waitForFunction(() => document.querySelectorAll('#layers .layer').length === 1);
    assert.equal(await page.locator('#layers .layer').count(), 1, 'NUGS project import restores the layer');
    await page.locator('#projectLibraryName').fill('Browser smoke project');
    await page.locator('#saveToLibrary').click();
    assert.equal(await page.locator('#projectLibraryList .project-library-item').count(), 1, 'project can be saved to the local library');
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.querySelectorAll('#layers .layer').length === 1);
    await page.locator('#nugsDrawerToggle').click();
    await projectGroup.evaluate((el) => { el.open = true; });
    await library.evaluate((el) => { el.open = true; });
    assert.equal(await page.locator('#projectLibraryList .project-library-item').count(), 1, 'local project library persists across page reloads');
    await page.locator('#projectLibraryList button').filter({ hasText: 'ادامه' }).click();
    assert.equal(await page.locator('#layers .layer').count(), 1, 'local library can reopen a project');
    await page.locator('#projectLibraryList button').filter({ hasText: 'حذف' }).click();
    assert.equal(await page.locator('#projectLibraryList .project-library-item').count(), 0, 'local library can remove a project');
    const drawerAfterLibrary = await page.locator('#unifiedDrawer').boundingBox();
    assert.ok(drawerAfterLibrary && drawerAfterLibrary.width <= 450, 'project library content stays within the compact drawer width');

    await page.locator('#nugsDrawerToggle').click();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('#nugsDrawerToggle').click();
    await page.waitForTimeout(300);
    const mobileDrawer = await page.locator('#unifiedDrawer').boundingBox();
    assert.ok(mobileDrawer && mobileDrawer.width <= 365, 'drawer fits a narrow mobile viewport');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(overflow <= 1, 'mobile layout has no horizontal page overflow');
    const designGroupMobile = page.locator('#unifiedDrawer > details.drawer-domain').filter({ hasText: 'طراحی و ترسیم' });
    await designGroupMobile.evaluate((el) => { el.open = true; });
    const toolsSectionMobile = designGroupMobile.locator(':scope > .drawer-domain-content > details').filter({ hasText: 'ابزارهای طراحی' });
    await toolsSectionMobile.evaluate((el) => { el.open = true; });
    await page.locator('#tools [data-tool="brush"]').click();
    const mobileInspector = await page.locator('#nugsToolSettings').boundingBox();
    assert.ok(mobileInspector && mobileInspector.width <= 374, 'floating tool inspector fits a narrow mobile viewport');
    await page.locator('#nugsToolSettingsClose').click();
    await page.locator('#nugsDrawerToggle').click();
    const quickActionsAtEnd = projectGroup.locator(':scope > .drawer-domain-content > details.drawer-subgroup').filter({ hasText: 'فرمان‌های سریع پروژه' });
    await quickActionsAtEnd.evaluate((el) => { el.open = true; });
    await page.locator('#play').click();
    await page.locator('#stop').click();
    const helpDialogPromise = page.waitForEvent('dialog').then(async (dialog) => {
      const message = dialog.message();
      await dialog.accept();
      return message;
    });
    await page.locator('#help').click();
    assert.ok((await helpDialogPromise).includes('راهنمای سریع'), 'Help opens the quick guide');
    const newDialogPromise = page.waitForEvent('dialog').then(async (dialog) => {
      const message = dialog.message();
      await dialog.accept();
      return message;
    });
    await page.locator('#new').click();
    assert.ok((await newDialogPromise).includes('پروژهٔ جاری پاک شود'), 'New Project asks for confirmation');
    await page.waitForFunction(() => document.querySelectorAll('#layers .layer').length === 0);
    assert.deepEqual(pageErrors, [], 'no uncaught browser exceptions');
    assert.deepEqual(consoleErrors, [], 'no browser console errors');
    console.log('NUGS Studio browser smoke tests: PASS (drawer, nested tools, guides, timeline, drawing, project round-trip, PNG export, mobile layout)');
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
