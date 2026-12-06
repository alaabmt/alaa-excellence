import test from 'node:test';
import assert from 'node:assert/strict';
import { createHandler } from '../supabase/functions/cphq-admin/handler.ts';

const owner = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
const other = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
const origin = 'https://tamayuz10x.com';
const config = {
  url: 'https://example.test', anonKey: 'synthetic-anon', serviceKey: 'synthetic-service',
  ownerId: owner, registerUrl: 'https://docs.google.com/spreadsheets/d/SYNTHETIC_TEST/edit',
};

function harness({ user = { id: owner, role: 'authenticated', is_anonymous: false },
  authStatus = 200, rows = [], dataStatus = 200, overrides = {} } = {}) {
  const requests = [];
  const fake = async (url, options) => {
    const target = new URL(url);
    requests.push({ target, options });
    if (target.pathname === '/auth/v1/user') {
      return Response.json(user, { status: authStatus });
    }
    assert.equal(target.pathname, '/rest/v1/cphq_questions');
    assert.equal(options.headers.apikey, config.serviceKey);
    assert.equal(options.headers.Authorization, 'Bearer ' + config.serviceKey);
    assert.ok(['HEAD', 'GET'].includes(options.method));
    if (options.method === 'HEAD') {
      return new Response(null, { status: dataStatus, headers: { 'Content-Range': '0-0/3' } });
    }
    return Response.json(rows, { status: dataStatus });
  };
  const handler = createHandler({ ...config, ...overrides }, fake);
  const run = (body = { action: 'summary' }, options = {}) =>
    handler(new Request('https://example.test/functions/v1/cphq-admin', {
      method: 'POST',
      headers: { Origin: origin, Authorization: 'Bearer synthetic-token', 'Content-Type': 'application/json' },
      body: JSON.stringify(body), ...options,
    }));
  return { run, requests };
}

test('unauthenticated request never queries bank', async () => {
  const { run, requests } = harness();
  const r = await run(undefined, { headers: { Origin: origin } });
  assert.equal(r.status, 401);
  assert.equal(requests.length, 0);
});
test('invalid session stops before bank access', async () => {
  const { run, requests } = harness({ authStatus: 401 });
  assert.equal((await run()).status, 401);
  assert.equal(requests.length, 1);
});
test('ordinary authenticated account cannot access questions or register', async () => {
  const { run, requests } = harness({ user: { id: other, role: 'authenticated' } });
  const r = await run({ action: 'detail', id: 110 });
  assert.equal(r.status, 403);
  assert.deepEqual(await r.json(), { error: 'admin_only' });
  assert.equal(requests.length, 1);
});
test('anonymous session denied', async () => {
  const { run, requests } = harness({ user: { id: owner, role: 'authenticated', is_anonymous: true } });
  assert.equal((await run()).status, 403);
  assert.equal(requests.length, 1);
});
test('missing owner configuration fails closed', async () => {
  const { run, requests } = harness({ overrides: { ownerId: '' } });
  assert.equal((await run()).status, 503);
  assert.equal(requests.length, 0);
});
test('foreign origin fails closed', async () => {
  const { run, requests } = harness();
  assert.equal((await run(undefined, { headers: { Origin: 'https://example.invalid' } })).status, 403);
  assert.equal(requests.length, 0);
});
test('CORS preflight returns no data', async () => {
  const { run, requests } = harness();
  const r = await run(undefined, { method: 'OPTIONS', body: undefined });
  assert.equal(r.status, 204);
  assert.equal(r.headers.get('Access-Control-Allow-Origin'), origin);
  assert.equal(requests.length, 0);
});
test('non-POST method denied', async () => {
  const { run, requests } = harness();
  assert.equal((await run(undefined, { method: 'GET', body: undefined })).status, 405);
  assert.equal(requests.length, 0);
});
test('owner summary checks actual count and private register link', async () => {
  const { run, requests } = harness();
  const r = await run();
  assert.equal(r.status, 200);
  const body = await r.json();
  assert.equal(body.total, 3);
  assert.equal(body.published, 3);
  assert.equal(body.register_url, config.registerUrl);
  assert.equal(r.headers.get('Cache-Control'), 'private, no-store');
  assert.equal(requests.length, 3);
  assert.equal(requests[2].target.searchParams.get('status'), 'eq.published');
});
test('untrusted register URL never returned', async () => {
  const { run } = harness({ overrides: { registerUrl: 'https://example.invalid/edit' } });
  assert.equal((await (await run()).json()).register_url, null);
});
test('range lookup is bounded and excludes key and rationale fields', async () => {
  const { run, requests } = harness();
  const r = await run({ action: 'list', from: 110, to: 129 });
  assert.equal(r.status, 200);
  const query = requests[1].target.searchParams;
  assert.deepEqual(query.getAll('id'), ['gte.110', 'lte.129']);
  assert.equal(query.get('limit'), '100');
  assert.ok(!query.get('select').includes('correct_index'));
  assert.ok(!query.get('select').includes('rationales'));
});
test('invalid or oversized range blocked before query', async () => {
  const { run, requests } = harness();
  assert.equal((await run({ action: 'list', from: 1, to: 101 })).status, 400);
  assert.equal(requests.length, 1);
});
test('exact item lookup returns stored answer only to owner', async () => {
  const item = { id: 110, stem: 'Synthetic test item', correct_index: 0 };
  const { run, requests } = harness({ rows: [item] });
  const r = await run({ action: 'detail', id: 110 });
  assert.equal(r.status, 200);
  assert.deepEqual((await r.json()).item, item);
  assert.equal(requests[1].target.searchParams.get('id'), 'eq.110');
  assert.equal(requests[1].target.searchParams.get('limit'), '1');
});
test('missing item returns 404', async () => {
  const { run } = harness();
  assert.equal((await run({ action: 'detail', id: 110 })).status, 404);
});
test('invalid id and unsupported actions never query bank', async () => {
  const { run, requests } = harness();
  assert.equal((await run({ action: 'detail', id: '110' })).status, 400);
  assert.equal((await run({ action: 'delete', id: 110 })).status, 400);
  assert.equal(requests.length, 2);
});
test('backend failure returns generic error without secrets', async () => {
  const { run } = harness({ dataStatus: 503 });
  const r = await run({ action: 'detail', id: 110 });
  assert.equal(r.status, 503);
  assert.deepEqual(await r.json(), { error: 'admin_unavailable' });
});
