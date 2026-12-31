import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.BASE_URL || 'http://127.0.0.1:8000';
const browser = await chromium.launch({ headless: true });

async function checkViewport(name, viewport) {
  const page = await browser.newPage({ viewport, javaScriptEnabled: false });
  const failures = [];

  async function expectVisible(path, selectors) {
    const response = await page.goto(base + path, { waitUntil: 'domcontentloaded' });
    if (!response || !response.ok()) failures.push(`${path}: HTTP ${response?.status()}`);
    for (const selector of selectors) {
      const count = await page.locator(selector).count();
      if (!count) failures.push(`${path}: missing ${selector}`);
    }
  }

  async function expectScriptResolves(path, suffix) {
    const response = await page.goto(base + path, { waitUntil: 'domcontentloaded' });
    if (!response || !response.ok()) failures.push(`${path}: HTTP ${response?.status()}`);
    const scripts = await page.locator('script[src]').evaluateAll(nodes => nodes.map(n => n.src));
    if (!scripts.some(src => src.endsWith(suffix))) failures.push(`${path}: missing script resolving to ${suffix}`);
  }

  await expectVisible('/account/register.html?lang=ar', [
    'input#firstName[autocomplete="given-name"]',
    'input#lastName[autocomplete="family-name"]',
    'input#email[type="email"]',
    'input#password[type="password"]',
    'input#confirmPassword[type="password"]',
    'button#togglePassword[type="button"]',
    'button#toggleConfirmPassword[type="button"]',
    'button#submit'
  ]);
  if (await page.locator('input#name, input#username, label[for="username"], #usernameLabel').count()) {
    failures.push('/account/register.html: legacy name or username field is still present');
  }

  await expectVisible('/account/login.html?lang=ar', [
    'input#email[type="email"]',
    'input#password[type="password"]',
    'button#togglePassword[type="button"]',
    'button#submit'
  ]);
  if (await page.locator('input#username, label[for="username"]').count()) {
    failures.push('/account/login.html: username field is present');
  }

  await expectVisible('/account/index.html?lang=ar', ['#title', '#logout', '#history']);
  await expectScriptResolves('/tools/learning-preference-profile/index.html', '/assets/js/auth-config.js');
  await expectScriptResolves('/tools/work-approach-assessment/index.html', '/assets/js/auth-config.js');

  await page.close();
  if (failures.length) throw new Error(`${name} failures:\n${failures.join('\n')}`);
  console.log(`${name}: PASS`);
}

await checkViewport('desktop', { width: 1440, height: 1000 });
await checkViewport('mobile', { width: 390, height: 844 });


// Exercise the dynamic account links in an isolated browser. Never use a real session.
async function checkAcademy(viewport, lang, owner) {
  const page = await browser.newPage({ viewport });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const module = body => ({ contentType: 'application/javascript', body });
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== new URL(base).origin) return route.abort();
    if (url.pathname === '/assets/js/assessment-auth-client.js') return route.fulfill(module(`
      const session = { user: { id: 'fixture', email: 'tester@example.org' } };
      const client = {
        auth: {
          getSession: async () => ({ data: { session } }),
          onAuthStateChange: callback => { window.sessionChanged = callback; }
        },
        functions: {
          async invoke(name, options) {
            window.catalogRequested = name === 'cphq-lms' && options.body.action === 'catalog';
            return { data: { owner: ${owner} } };
          }
        },
        from() {
          return {
            select() { return this; }, eq() { return this; }, order() { return this; },
            maybeSingle: async () => ({ data: null }), limit: async () => ({ data: [] })
          };
        }
      };
      export async function currentSession() { return { client, session }; }
    `));
    if (url.pathname === '/assets/js/assessment-reports-client.js') {
      return route.fulfill(module('export async function listAssessmentReports(){return {reports:[]}} export function openAssessmentReport(){}'));
    }
    if (url.pathname === '/assets/js/account-report-auto.js') return route.fulfill(module(''));
    return route.continue();
  });
  try {
    await page.goto(base + '/account/?lang=' + lang);
    await page.locator('#history .empty-actions').waitFor({ timeout: 5000 });
    assert.equal(await page.evaluate(() => window.catalogRequested), true);
    const links = page.locator('#tx-private-academy a');
    if (owner) {
      assert.deepEqual(await links.evaluateAll(nodes => nodes.map(a => a.href)),
        [new URL('/cphq-course.html?lang=' + lang, base).href, new URL('/cphq-course-admin.html?lang=' + lang, base).href]);
      assert.equal(await links.first().textContent(), lang === 'ar' ? 'افتح الدورة' : 'Open course');
      assert.equal(await links.last().textContent(), lang === 'ar' ? 'لوحة الإدارة' : 'Manage course');
      for (const link of await links.all()) {
        const box = await link.boundingBox();
        assert(box && box.x >= 0 && box.x + box.width <= viewport.width);
      }
      await page.evaluate(() => window.sessionChanged('SIGNED_OUT', null));
    }
    assert.equal(await links.count(), 0);
    assert.equal(await page.locator('#tx-private-academy').count(), 0);
    assert.deepEqual(errors, []);
    console.log('Account CPHQ course check passed', viewport.width, lang, owner ? 'owner and sign-out' : 'other user');
  } finally {
    await page.close();
  }
}

for (const width of [320, 390, 1440]) {
  for (const lang of ['ar', 'en']) {
    for (const owner of [true, false]) await checkAcademy({ width, height: 844 }, lang, owner);
  }
}

// Use the real learner and player modules. Auth, API calls and storage stay inside this context.
async function checkPrivateCourse(width, lang, owner) {
  const page = await browser.newPage({ viewport: { width, height: 844 }, javaScriptEnabled: true, serviceWorkers: 'block' });
  page.setDefaultTimeout(6000);
  const errors = [], requests = [];
  page.on('pageerror', error => errors.push(error.message));
  const origin = new URL(base).origin;
  const token = owner ? 'fixture-owner' : 'fixture-other';
  const first = {
    id: 'i' + '1'.repeat(32), revisionId: '00000000-0000-4000-8000-000000000001',
    kind: 'video', title: lang === 'ar' ? 'مقدمة الدورة' : 'Course introduction', size: 49778964, mime: 'video/mp4',
    info: { duration: 90, chapters: [{ time: 0, title: 'Legacy cue title' }] }
  };
  const reading = {
    id: 'i' + '2'.repeat(32), revisionId: '00000000-0000-4000-8000-000000000002',
    kind: 'reading', title: 'QA reading', size: 90000, mime: 'application/pdf'
  };
  const article = {
    format: 'article',
    content: {
      intro: 'مقدمة قراءة تجريبية.',
      sections: [{label: 'مثال', title: 'مثال', blocks: ['نص تجريبي يظهر داخل صفحة الدرس.']}]
    }
  };
  const modules = [
    { title: 'CPHQ', items: [first] },
    { title: 'Domain 1', items: [reading] }
  ];
  const signed = ext => origin + '/storage/v1/object/sign/cphq-lms-private/course/' + first.id + '/' + first.revisionId + '.' + ext + '?token=fixture';
  const media = { title: first.title, mime: first.mime, url: signed('mp4'), posterURL: signed('jpg'), captionsURL: signed('vtt') };
  const script = body => ({ contentType: 'application/javascript', body });
  // Hold the video request open until sign-out so decoder errors cannot cause unrelated renewals.
  let releaseVideo;
  const pendingVideo = new Promise(resolve => { releaseVideo = resolve; });
  await page.route('**/*', async route => {
    const request = route.request(), url = new URL(request.url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname === '/assets/js/unified-navigation.js') return route.fulfill(script(''));
    if (url.pathname === '/assets/js/auth-config.js') return route.fulfill(script(`
      window.TAMAYUZ_AUTH_CONFIG = { publicConfigEndpoint: location.origin + '/functions/v1/config', loginPath: '/account/login.html' };
    `));
    if (url.pathname === '/assets/js/assessment-auth-client.js') return route.fulfill(script(`
      let session = { user: { id: '${token}' }, access_token: '${token}' }, changed;
      window.fixtureSignOut = async () => { session = null; changed('SIGNED_OUT', null); return {error:null}; };
      export async function createAuthClient() {
        return { auth: {
          getSession: async () => ({data:{ session }}),
          onAuthStateChange: callback => { changed = callback; },
          signOut: window.fixtureSignOut
        } };
      }
    `));
    if (url.pathname === '/functions/v1/cphq-lms') {
      if (request.method() !== 'POST' || request.headers().authorization !== 'Bearer ' + token) {
        return route.fulfill({ status: 401, json: { error: 'sign_in' } });
      }
      const params = request.postDataJSON();
      requests.push(params);
      if (!owner) return route.fulfill({ status: 403, json: { error: 'owner_only' } });
      if (params.action === 'catalog') return route.fulfill({ json: { owner: true, modules } });
      if (params.action === 'media' && params.itemId === first.id) return route.fulfill({ json: media });
      if (params.action === 'lesson' && params.itemId === reading.id && params.revisionId === reading.revisionId) {
        return route.fulfill({ json: article });
      }
      return route.fulfill({ status: 400, json: { error: 'invalid_request' } });
    }
    if (url.href === media.url) {
      await pendingVideo;
      return route.abort().catch(() => {});
    }
    if (url.href === media.posterURL) return route.fulfill({
      contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="90"/>'
    });
    if (url.href === media.captionsURL) return route.fulfill({
      contentType: 'text/vtt', body: 'WEBVTT\n\n00:00:00.000 --> 00:00:02.000\nمقدمة الدورة\n'
    });
    if (url.pathname.startsWith('/storage/') || url.pathname.startsWith('/functions/')) return route.abort();
    return route.continue();
  });
  const checkWidth = async locator => {
    const box = await locator.boundingBox();
    assert(box && box.x >= -1 && box.x + box.width <= width + 1, 'Lesson content must fit the viewport');
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    return box;
  };
  try {
    const path = '/cphq-course.html?lang=' + lang;
    const popups = [];
    page.on('popup', popup => popups.push(popup));
    await page.goto(base + path, { waitUntil: 'domcontentloaded' });
    assert.equal(await page.locator('html').getAttribute('lang'), lang);
    const rows = page.locator('#main a[data-resource]');
    const privateElements = page.locator('#main a[data-resource], #course-header .switch, #lesson-title, #main video, #main track, .lesson-article, #media[open]');
    if (owner) {
      // A playable, full-width lesson must already be present without any click.
      const video = page.locator('#main .lesson-frame video[controls][playsinline][src]');
      await video.waitFor();
      const box = await checkWidth(video);
      assert(box.width >= width * (width < 600 ? 0.8 : 0.4), 'Video is too small for the page');
      assert.equal(await page.locator('dialog[open], #main iframe').count(), 0);
      assert.equal(await page.locator('#main .film-chapters, #main [data-cue], #main track[kind="chapters"]').count(), 0);
      assert(!(await page.locator('#main').textContent()).includes('Legacy cue title'));
      assert.equal(await page.locator('#main [data-skip]').count(), 2);
      assert.equal(await page.locator('#main [data-full]').count(), 1);
      assert.equal(await video.getAttribute('src'), media.url);
      assert.equal(await video.getAttribute('poster'), media.posterURL);
      assert.equal(await video.getAttribute('crossorigin'), 'anonymous');
      assert.equal(await video.locator('track[srclang="ar"]').getAttribute('src'), media.captionsURL);
      assert((await page.locator('#lesson-title').textContent()).includes(first.title));
      assert.deepEqual(requests[0], { action: 'catalog' });
      assert.deepEqual(requests[1], { action: 'media', itemId: first.id, revisionId: first.revisionId, draft: false });
      const menu = page.locator('#contents-toggle');
      if (width < 600) {
        assert.equal(await rows.first().isVisible(), false);
        await menu.click();
      }
      await rows.first().waitFor();
      assert.equal(await rows.count(), 2);
      assert((await rows.first().textContent()).includes(first.title));
      await checkWidth(rows.first());
      const readingURL = new URL(await rows.nth(1).getAttribute('href'), page.url());
      assert.equal(readingURL.pathname, '/cphq-course.html');
      assert.equal(readingURL.searchParams.get('lang'), lang);
      assert.equal(readingURL.searchParams.get('lesson'), reading.id);
      if (width < 600) {
        await menu.click();
        await rows.first().waitFor({ state: 'hidden' });
      }
      await page.evaluate(() => window.fixtureSignOut());
    } else {
      await page.locator('#main .gate a[href="/account/?lang=' + lang + '"]').waitFor();
      assert.match(await page.locator('#main .gate [role=status]').textContent(), lang === 'ar' ? /للمالك/ : /owner/);
      assert.equal(await privateElements.count(), 0);
      await page.locator('#course-header #logout').click();
    }
    const login = page.locator('#main .gate a[href^="/account/login.html"]');
    await login.waitFor();
    assert.equal(new URL(await login.getAttribute('href'), base).searchParams.get('next'), path);
    assert.equal(await privateElements.count(), 0);
    assert.equal(await page.locator('#course-header #logout').count(), 0);
    assert.deepEqual(requests.map(r => r.action), owner ? ['catalog', 'media'] : ['catalog']);
    if (owner) {
      // A separate deep link must render the reading directly, without a document viewer.
      await page.goto(base + path + '&lesson=' + reading.id, { waitUntil: 'domcontentloaded' });
      const native = page.locator('#main .lesson-article');
      await native.waitFor();
      assert((await native.textContent()).includes(article.content.sections[0].blocks[0]));
      assert.equal(await page.locator('dialog[open], #main iframe, #main embed, #main object, #main video').count(), 0);
      assert.deepEqual(requests.map(r => r.action), ['catalog', 'media', 'catalog', 'lesson']);
      await checkWidth(native);
      await native.locator('.ar-size').click();
      assert.equal(await native.locator('.ar-size').getAttribute('aria-pressed'), 'true');
      await checkWidth(native);
      await page.evaluate(() => window.fixtureSignOut());
      await login.waitFor();
      assert.equal(await privateElements.count(), 0);
    }
    assert.equal(popups.length, 0);
    assert.deepEqual(errors, []);
    console.log('Private CPHQ learner check passed', width, lang, owner ? 'inline video, reading, sign-out' : 'denied');
  } finally {
    releaseVideo();
    await page.close();
  }
}

for (const width of [320, 390, 1280]) {
  for (const lang of ['ar', 'en']) {
    for (const owner of [true, false]) await checkPrivateCourse(width, lang, owner);
  }
}

await browser.close();
console.log('Assessment auth browser smoke test: PASS');
