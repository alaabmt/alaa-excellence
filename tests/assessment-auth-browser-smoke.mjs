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
    const links = page.locator('a[href^="https://academy.tamayuz10x.com/"]');
    if (owner) {
      assert.deepEqual(await links.evaluateAll(nodes => nodes.map(a => a.href)),
        ['https://academy.tamayuz10x.com/course.html', 'https://academy.tamayuz10x.com/']);
      assert.equal(await links.first().textContent(), lang === 'ar' ? 'افتح الدورة' : 'Open course');
      for (const link of await links.all()) {
        const box = await link.boundingBox();
        assert(box && box.x >= 0 && box.x + box.width <= viewport.width);
      }
      await page.evaluate(() => window.sessionChanged('SIGNED_OUT', null));
    }
    assert.equal(await links.count(), 0);
    assert.deepEqual(errors, []);
    console.log('Account academy check passed', viewport.width, lang, owner ? 'owner and sign-out' : 'other user');
  } finally {
    await page.close();
  }
}

for (const width of [320, 390, 1440]) {
  for (const lang of ['ar', 'en']) {
    for (const owner of [true, false]) await checkAcademy({ width, height: 844 }, lang, owner);
  }
}

await browser.close();
console.log('Assessment auth browser smoke test: PASS');
