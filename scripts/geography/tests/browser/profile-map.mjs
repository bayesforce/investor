/** Optional Playwright/CDP benchmark against a production build.
 * Reports whole-browser PSS on Linux; range payloads can include cached reads.
 * Fixed settings: reported deviceMemory 4 GB, nominal DPR 2, CPU throttle 2x.
 */
const { chromium, expect } = await import(
  process.env.PLAYWRIGHT_MODULE || '@playwright/test'
);
import { readFileSync, writeFileSync } from 'node:fs';
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_EXECUTABLE_PATH,
  args: ['--enable-unsafe-swiftshader']
});
const p = await browser.newPage({
  viewport: { width: 1366, height: 768 },
  deviceScaleFactor: 2,
  reducedMotion: 'reduce'
});
await p.addInitScript(() =>
  Object.defineProperty(navigator, 'deviceMemory', { get: () => 4 })
);
const cdp = await p.context().newCDPSession(p);
const sys = await browser.newBrowserCDPSession();
await cdp.send('Performance.enable');
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 2 });
const errors = [],
  responses = [];
p.on('pageerror', (e) => errors.push(e.message));
p.on('response', (r) => {
  if (r.url().includes('.pmtiles'))
    responses.push({
      bytes: Number(r.headers()['content-length'] || 0),
      status: r.status()
    });
});
async function memory() {
  const { processInfo } = await sys.send('SystemInfo.getProcessInfo');
  let pssKB = 0,
    readableProcesses = 0;
  for (const proc of processInfo) {
    try {
      pssKB += Number(
        readFileSync(`/proc/${proc.id}/smaps_rollup`, 'utf8').match(
          /^Pss:\s+(\d+)/m
        )[1]
      );
      readableProcesses++;
    } catch {}
  }
  const { metrics } = await cdp.send('Performance.getMetrics');
  return {
    browserPssMiB: readableProcesses ? Math.round(pssKB / 1024) : null,
    mainHeapMiB: Math.round(
      metrics.find((m) => m.name === 'JSHeapUsedSize').value / 1024 / 1024
    )
  };
}
async function select(name) {
  const input = p.getByRole('combobox', { name: 'Search countries & places' });
  await input.fill(name);
  await expect(p.getByRole('option').first()).toContainText(name);
  await input.press('Enter');
  await p.waitForLoadState('networkidle');
  await p.waitForTimeout(500);
}
try {
  const start = Date.now();
  await p.goto(
    (process.env.MAP_REVIEW_URL || 'http://127.0.0.1:5182') + '/map'
  );
  await expect(
    p.getByRole('button', { name: 'Zoom in', exact: true })
  ).toBeEnabled({ timeout: 60000 });
  await p.waitForLoadState('networkidle');
  const deviceMemory = await p.evaluate(() => navigator.deviceMemory);
  const ratio = await p
    .locator('canvas.maplibregl-canvas')
    .evaluate((c) => c.width / c.clientWidth);
  const world = {
    deviceMemory,
    pixelRatio: ratio,
    readyMs: Date.now() - start,
    ...(await memory()),
    rangePayloadBytes: responses.reduce((s, r) => s + r.bytes, 0)
  };
  await select('India');
  await select('Punjab');
  await select('Amritsar');
  const detail = await memory();
  await p.evaluate(() => {
    window.__frames = [];
    window.__tracking = true;
    let prev = performance.now();
    function tick(t) {
      if (!window.__tracking) return;
      window.__frames.push(t - prev);
      prev = t;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
  const canvas = p.locator('canvas.maplibregl-canvas');
  const box = await canvas.boundingBox();
  for (let i = 0; i < 4; i++) {
    await p.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
    await p.mouse.down();
    await p.mouse.move(
      box.x + box.width * (i % 2 ? 0.35 : 0.65),
      box.y + box.height * 0.5,
      { steps: 16 }
    );
    await p.mouse.up();
    await p.waitForTimeout(150);
  }
  const frames = await p.evaluate(() => {
    window.__tracking = false;
    return window.__frames;
  });
  await p.waitForLoadState('networkidle');
  const pan = await memory();
  await p.getByRole('link', { name: 'Markets', exact: true }).click();
  await p.waitForTimeout(800);
  const inactive = await memory();
  const sorted = frames.filter((n) => n > 0).sort((a, b) => a - b);
  const result = {
    world,
    detail,
    pan,
    inactive,
    panFrameP95Ms: Math.round(sorted[Math.floor(sorted.length * 0.95)]),
    allTileReads206: responses.every((r) => r.status === 206),
    errors
  };
  if (process.env.PROFILE_OUTPUT)
    writeFileSync(process.env.PROFILE_OUTPUT, JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result));
  expect(errors).toEqual([]);
} finally {
  await browser.close();
}
