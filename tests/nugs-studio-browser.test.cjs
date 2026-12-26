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
    const handle = await page.locator('#nugsDrawerToggle').boundingBox();
    assert.ok(handle && handle.width <= 12 && handle.height >= 60, 'drawer handle is a thin edge tab');
    assert.ok(await page.locator('#nugsCategoryRail').count() === 0, 'legacy category rail is absent');

    await page.locator('#nugsDrawerToggle').click();
    await page.waitForTimeout(300);
    const drawerBox = await page.locator('#unifiedDrawer').boundingBox();
    assert.ok(drawerBox && drawerBox.x < 1365 && drawerBox.width > 250, 'drawer opens over the canvas');

    const design = page.locator('#unifiedDrawer > details.drawer-domain').filter({ hasText: 'طراحی و ترسیم' });
    await design.locator(':scope > summary').click();
    const tools = design.locator(':scope > .drawer-domain-content > details').filter({ hasText: 'ابزارهای طراحی' });
    await tools.locator(':scope > summary').click();
    await page.locator('#tools [data-tool="brush"]').click();
    assert.ok(await page.locator('#tools [data-tool="brush"]').evaluate((el) => el.classList.contains('active')), 'brush tool can be selected');

    const guideGroup = page.locator('#unifiedDrawer > details.drawer-domain').filter({ hasText: 'راهنما و دقت' });
    await guideGroup.locator(':scope > summary').click();
    const blueprintSection = guideGroup.locator(':scope > .drawer-domain-content > details').filter({ hasText: 'بلوپرینت، راهنما و کنترل دقت' });
    await blueprintSection.locator(':scope > summary').click();
    await page.locator('#guideCenter').check();
    await page.locator('#guideXYZ').check();
    assert.ok((await page.locator('#nugsGuideOverlay').innerHTML()).includes('M500 0V560'), 'center guides render');
    assert.ok((await page.locator('#nugsGuideOverlay').innerHTML()).includes('>X<'), 'XYZ orientation marker renders');

    await page.locator('#nugsDrawerBackdrop').click();
    await page.locator('#timelineMonitorToggle').check();
    await page.locator('.stage .timeline').waitFor({ state: 'visible' });
    await page.locator('#timelineMonitorClose').click();
    await page.locator('.stage .timeline').waitFor({ state: 'hidden' });

    const canvas = await page.locator('#view').boundingBox();
    assert.ok(canvas && canvas.width > 300, 'canvas has a usable desktop width');
    await page.mouse.move(canvas.x + canvas.width * 0.30, canvas.y + canvas.height * 0.35);
    await page.mouse.down();
    await page.mouse.move(canvas.x + canvas.width * 0.42, canvas.y + canvas.height * 0.44, { steps: 5 });
    await page.mouse.up();
    await page.waitForFunction(() => document.querySelectorAll('#layers .layer').length === 1);
    assert.equal(await page.locator('#layers .layer').count(), 1, 'drawing creates a layer even while the layer panel is collapsed');

    const projectGroup = page.locator('#unifiedDrawer > details.drawer-domain').filter({ hasText: 'پروژه، کتابخانه و خروجی' });
    await page.locator('#nugsDrawerToggle').click();
    await projectGroup.locator(':scope > summary').click();
    await projectGroup.locator(':scope > .drawer-domain-content > details.drawer-subgroup').filter({ hasText: 'فرمان‌های سریع پروژه' }).locator(':scope > summary').click();

    const projectDownloadPromise = page.waitForEvent('download');
    await page.locator('#save').click();
    const projectDownload = await projectDownloadPromise;
    const projectPath = path.join(require('node:os').tmpdir(), 'nugs-browser-roundtrip.nugs');
    await projectDownload.saveAs(projectPath);
    const project = JSON.parse(fs.readFileSync(projectPath, 'utf8'));
    assert.ok(Array.isArray(project.items) && project.items.length === 1, 'project export preserves the drawn layer');

    const exportSubgroup = projectGroup.locator(':scope > .drawer-domain-content > details.drawer-subgroup').filter({ hasText: 'مدیریت فایل و قالب‌های خروجی' });
    await exportSubgroup.locator(':scope > summary').click();
    assert.equal(await page.locator('#exportGIF').isDisabled(), true, 'unsupported GIF is honestly disabled');
    assert.equal(await page.locator('#exportVideo').isDisabled(), true, 'unsupported video is honestly disabled');

    const pngDownloadPromise = page.waitForEvent('download');
    await page.locator('#exportPNG').click();
    const pngDownload = await pngDownloadPromise;
    const pngPath = path.join(require('node:os').tmpdir(), 'nugs-browser-export.png');
    await pngDownload.saveAs(pngPath);
    assert.ok(fs.statSync(pngPath).size > 100, 'PNG export produces non-empty data');

    await page.locator('#projectImportFile').setInputFiles(projectPath);
    await page.waitForFunction(() => document.querySelectorAll('#layers .layer').length === 1);
    assert.equal(await page.locator('#layers .layer').count(), 1, 'NUGS project import restores the layer');

    await page.locator('#nugsDrawerBackdrop').click();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('#nugsDrawerToggle').click();
    await page.waitForTimeout(300);
    const mobileDrawer = await page.locator('#unifiedDrawer').boundingBox();
    assert.ok(mobileDrawer && mobileDrawer.width <= 365, 'drawer fits a narrow mobile viewport');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(overflow <= 1, 'mobile layout has no horizontal page overflow');
    await page.locator('#nugsDrawerBackdrop').click();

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
