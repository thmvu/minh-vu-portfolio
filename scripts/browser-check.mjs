import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';

const port = 5174, base = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ['scripts/serve.mjs'], {
  env: { ...process.env, PORT: String(port) },
  stdio: 'pipe',
  windowsHide: true
});
await new Promise((resolve, reject) => {
  server.stdout.once('data', resolve);
  server.once('error', reject);
});

const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
});
let passed = 0;
const errors = [];
async function check(name, run) {
  await run();
  passed++;
  console.log(`PASS ${name}`);
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('pageerror', error => errors.push(error.message));

try {
  await page.goto(base);
  await page.locator('.project-card').last().waitFor();

  await check('all 8 AI/ML/CV projects and 3 software systems render, filters restore library', async () => {
    assert.equal(await page.locator('.project-card').count(), 8);
    assert.equal(await page.locator('.project-card--featured').count(), 0);
    assert.equal(await page.locator('.software-card').count(), 3);
    for (const [filter, count, featured] of [['cv', 3, 1], ['ml', 2, 0], ['ai', 3, 1], ['all', 8, 0]]) {
      await page.locator(`[data-filter="${filter}"]`).click();
      await page.waitForTimeout(120);
      assert.equal(await page.locator('.project-card').count(), count);
      assert.equal(await page.locator('.project-card--featured').count(), featured);
      assert.equal(await page.locator(`[data-filter="${filter}"]`).getAttribute('aria-pressed'), 'true');
    }
  });

  await check('interactive vision comparison switches cleanly between Traffic ITS Pro and VSL', async () => {
    assert.equal(await page.locator('[data-compare="traffic"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('[data-compare="vsl"]').getAttribute('aria-pressed'), 'false');
    assert.match(await page.locator('#compare-item-title').innerText(), /Traffic Monitor/);
    assert.match(await page.locator('#compare-image').getAttribute('src'), /traffic\.svg$/);
    assert.equal(await page.locator('#compare-primary-link').getAttribute('href'), 'project.html?project=traffic');

    await page.locator('[data-compare="vsl"]').click();
    assert.equal(await page.locator('[data-compare="vsl"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('[data-compare="traffic"]').getAttribute('aria-pressed'), 'false');
    assert.match(await page.locator('#compare-item-title').innerText(), /Vietnamese Sign Language/);
    assert.match(await page.locator('#compare-image').getAttribute('src'), /vsl\.svg$/);
    assert.equal(await page.locator('#compare-primary-link').getAttribute('href'), 'project.html?project=vsl');
    assert.equal(await page.locator('#compare-secondary-link').getAttribute('href'), 'project.html?project=traffic');

    await page.locator('[data-compare="traffic"]').click();
    assert.equal(await page.locator('[data-compare="traffic"]').getAttribute('aria-pressed'), 'true');
    assert.match(await page.locator('#compare-image').getAttribute('src'), /traffic\.svg$/);
  });

  await check('language persists, rich case study tables/pipelines and credits stay accurate', async () => {
    await page.locator('#language').click();
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    assert.match(await page.title(), /Portfolio/);
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');

    await page.goto(`${base}/project.html?project=querypilot`);
    await page.locator('.project-text').waitFor();
    assert.match(await page.locator('.project-text').innerText(), /Tech Lead, DevOps & Core Backend Developer/);
    const qpLinks = await page.locator('.project-aside a').evaluateAll(els => els.map(e => e.getAttribute('href')));
    assert.deepEqual(qpLinks, [
      'https://query-pilot-fe.vercel.app',
      'https://github.com/thanhpro82/QueryPilot-BE',
      'https://github.com/thanhpro82/QueryPilot-FE'
    ]);
    assert.equal(await page.locator('.pipeline-step').count(), 4);
    assert.equal(await page.locator('.case-metric').count(), 4);

    await page.goto(`${base}/project.html?project=vsl`);
    await page.locator('.project-text').waitFor();
    assert.match(await page.locator('.project-text').innerText(), /Phạm Thị Minh Ngọc led UI\/UX/);
    assert.equal(await page.locator('.project-aside a').first().getAttribute('href'), 'https://github.com/thmvu/vietnamese-sign-language-web');
    assert.equal(await page.locator('.pipeline-step').count(), 4);
    assert.equal(await page.locator('.case-metric').count(), 4);

    await page.goto(`${base}/project.html?project=kt`);
    await page.locator('.spec-table').waitFor();
    assert.match(await page.locator('.spec-table').innerText(), /0\.178223/);
  });

  await check('unknown project is handled without inserting untrusted query HTML', async () => {
    await page.goto(`${base}/project.html?project=%3Cscript%3E`);
    await page.locator('.not-found').waitFor();
    assert.match(await page.locator('h1').innerText(), /Project not found/);
  });

  await page.goto(base);
  await page.locator('#language').click();

  await check('WebGL is bounded, HUD telemetry updates, pause/reset and keyboard controls work', async () => {
    await page.locator('#hand-stage[data-ready]').waitFor();
    const dims = await page.locator('#hand-canvas').evaluate(el => ({ ratio: el.width / el.getBoundingClientRect().width }));
    assert.ok(dims.ratio <= 1.51);
    assert.match(await page.locator('#hud-keypoint').innerText(), /\[/);
    await page.locator('#motion-toggle').click();
    assert.match(await page.locator('#motion-toggle').getAttribute('aria-label'), /Bật/);
    await page.locator('#hand-stage').focus();
    const initialAngles = await page.locator('#hud-angles').innerText();
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(160);
    assert.notEqual(await page.locator('#hud-angles').innerText(), initialAngles);
    await page.locator('#reset-camera').click();
    assert.equal(await page.locator('#hud-angles').innerText(), initialAngles);
    await page.locator('#motion-toggle').click();
    assert.match(await page.locator('#motion-toggle').getAttribute('aria-label'), /Dừng/);
  });

  await mkdir('work/shots', { recursive: true });
  for (const [width, height] of [[1440, 900], [1024, 768], [820, 1180], [768, 1024], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await page.goto(base);
    await page.locator('.project-card').last().waitFor();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(async image => {
        image.loading = 'eager';
        await image.decode().catch(() => {});
      }));
    });
    await page.screenshot({ path: `work/shots/browser-${width}.png`, fullPage: true });
    await check(`layout and assets at ${width}×${height}`, async () => {
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      const broken = await page.locator('img').evaluateAll(imgs => imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src));
      assert.deepEqual(broken, []);
      const overlap = await page.locator('h1').evaluate(el => el.getBoundingClientRect().right > innerWidth);
      assert.equal(overlap, false);
    });
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${base}/project.html?project=kt`);
  await page.locator('.spec-table').waitFor();
  await page.screenshot({ path: 'work/shots/case-study-1440.png', fullPage: true });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await check('mobile menu works with touch-sized controls and Escape', async () => {
    await page.locator('#menu-toggle').click();
    assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'), 'true');
    await page.locator('#navigation a[href="#about"]').click();
    assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'), 'false');
    await page.locator('#menu-toggle').click();
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'), 'false');
  });

  await check('narrow screens and enlarged text keep opening cover and 3D hand controls in the document', async () => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(base);
    await page.locator('.project-card').last().waitFor();
    await page.evaluate(() => {
      for (const el of document.querySelectorAll('h1,.manifest-context,.ts-manifest .ts-button,.manifest-hand-meta,.hand-readout code')) {
        el.style.fontSize = `${parseFloat(getComputedStyle(el).fontSize) * 2}px`;
      }
    });
    const beforeActivate = await page.evaluate(() => {
      const cover = document.querySelector('#top').getBoundingClientRect();
      const title = document.querySelector('#top h1').getBoundingClientRect();
      const cta = document.querySelector('#top .ts-button').getBoundingClientRect();
      const stage = document.querySelector('#hand-stage').getBoundingClientRect();
      const activate = document.querySelector('#activate-3d').getBoundingClientRect();
      return {
        coverBottom: cover.bottom,
        titleBottom: title.bottom,
        ctaBottom: cta.bottom,
        stageBottom: stage.bottom,
        activateBottom: activate.bottom,
        activateHeight: activate.height,
        overflow: document.documentElement.scrollWidth > innerWidth
      };
    });
    assert.ok(beforeActivate.coverBottom >= beforeActivate.titleBottom - 1);
    assert.ok(beforeActivate.coverBottom >= beforeActivate.ctaBottom - 1);
    assert.ok(beforeActivate.coverBottom >= beforeActivate.stageBottom - 1);
    assert.ok(beforeActivate.activateHeight > 0);
    assert.ok(beforeActivate.coverBottom >= beforeActivate.activateBottom - 1);
    assert.equal(beforeActivate.overflow, false);

    await page.locator('#activate-3d').click();
    await page.locator('#hand-stage[data-ready]').waitFor();
    const afterActivate = await page.evaluate(() => {
      const cover = document.querySelector('#top').getBoundingClientRect();
      const stage = document.querySelector('#hand-stage').getBoundingClientRect();
      const reset = document.querySelector('#reset-camera').getBoundingClientRect();
      const motion = document.querySelector('#motion-toggle').getBoundingClientRect();
      return {
        coverBottom: cover.bottom,
        stageBottom: stage.bottom,
        resetBottom: reset.bottom,
        resetHeight: reset.height,
        motionBottom: motion.bottom,
        motionHeight: motion.height,
        overflow: document.documentElement.scrollWidth > innerWidth
      };
    });
    assert.ok(afterActivate.resetHeight > 0);
    assert.ok(afterActivate.motionHeight > 0);
    assert.ok(afterActivate.coverBottom >= afterActivate.stageBottom - 1);
    assert.ok(afterActivate.coverBottom >= afterActivate.resetBottom - 1);
    assert.ok(afterActivate.coverBottom >= afterActivate.motionBottom - 1);
    assert.equal(afterActivate.overflow, false);
  });

  await check('reduced motion preserves a visible static hand, sticky header backdrop, and opt-in 3D', async () => {
    const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
    const p = await context.newPage();
    await p.goto(base);
    await p.locator('#hand-stage[data-fallback]').waitFor();
    assert.equal(await p.locator('.hand-poster').isVisible(), true);
    assert.equal(await p.locator('#activate-3d').isVisible(), true);
    await p.evaluate(() => new Promise(resolve => {
      window.scrollTo(0, 500);
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    }));
    await p.locator('#site-header[data-scrolled]').waitFor();
    const headerOpacity = await p.evaluate(() => getComputedStyle(document.querySelector('#site-header'), '::before').opacity);
    assert.equal(headerOpacity, '1');
    await p.evaluate(() => new Promise(resolve => {
      window.scrollTo(0, 0);
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    }));
    await p.locator('#activate-3d').click();
    await p.locator('#hand-stage[data-ready]').waitFor();
    await p.locator('#hand-stage').scrollIntoViewIfNeeded();
    const box = await p.locator('#hand-stage').boundingBox();
    const beforeMove = await p.locator('#hud-angles').innerText();
    await p.mouse.move(box.x + box.width * 0.85, box.y + box.height * 0.25);
    await p.waitForTimeout(220);
    assert.notEqual(await p.locator('#hud-angles').innerText(), beforeMove);
    await context.close();
  });

  await check('unavailable WebGL preserves poster, projects, and navigation', async () => {
    const context = await browser.newContext();
    await context.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        return /^webgl/.test(type) ? null : original.call(this, type, ...args);
      };
    });
    const p = await context.newPage();
    await p.goto(base);
    await p.locator('#hand-stage[data-fallback]').waitFor();
    assert.equal(await p.locator('.hand-poster').isVisible(), true);
    await p.locator('#activate-3d').click();
    assert.equal(await p.locator('.project-card').count(), 8);
    await context.close();
  });

  await check('context loss reveals poster and restores safely', async () => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(base);
    await page.locator('#hand-stage[data-ready]').waitFor();
    await page.locator('#hand-canvas').evaluate(canvas => {
      window.testContextExtension = canvas.getContext('webgl').getExtension('WEBGL_lose_context');
      window.testContextExtension.loseContext();
    });
    await page.locator('#hand-stage[data-fallback]').waitFor();
    assert.equal(await page.locator('.hand-poster').isVisible(), true);
    await page.evaluate(() => window.testContextExtension.restoreContext());
    await page.locator('#hand-stage[data-ready]').waitFor();
  });

  await check('blocked localStorage still permits switching language', async () => {
    const context = await browser.newContext();
    await context.addInitScript(() => Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('blocked', 'SecurityError'); }
    }));
    const p = await context.newPage();
    await p.goto(base);
    await p.locator('#language').click();
    assert.equal(await p.locator('html').getAttribute('lang'), 'en');
    await context.close();
  });

  await check('static portfolio remains accessible with JavaScript disabled', async () => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const p = await context.newPage();
    await p.goto(base);
    assert.equal(await p.locator('.source-list a').count(), 8);
    assert.equal(await p.locator('.hand-poster').isVisible(), true);
    assert.ok(await p.locator('h1').innerText());
    await context.close();
  });

  await check('mobile with CPU throttling stays usable and keeps animation opt-in', async () => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    const p = await context.newPage();
    const cdp = await context.newCDPSession(p);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await p.goto(base);
    await p.locator('.project-card').last().waitFor();
    assert.equal(await p.locator('#hand-stage').getAttribute('data-ready'), null);
    await p.locator('#activate-3d').click();
    await p.locator('#hand-stage[data-ready]').waitFor();
    assert.ok(await p.locator('#hand-canvas').evaluate(el => el.width / el.getBoundingClientRect().width) <= 1.01);
    await context.close();
  });

  assert.deepEqual(errors, []);
  console.log(`\n${passed} browser checks passed; no page errors.`);
} finally {
  await browser.close();
  server.kill();
}
