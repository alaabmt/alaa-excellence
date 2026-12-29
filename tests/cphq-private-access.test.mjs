import test from 'node:test'
import assert from 'node:assert/strict'
import { createHandler } from '../supabase/functions/cphq-lms/handler.mjs'

const owner = {
  id: '11111111-1111-4111-8111-111111111111',
  role: 'authenticated', email: 'fixture@example.org', email_confirmed_at: '2026-01-01T00:00:00Z'
}
const video = {
  id: 'i' + '1'.repeat(32), revisionId: '22222222-2222-4222-8222-222222222222',
  kind: 'video', mime: 'video/mp4', title: 'Example', info: { duration: 30, chapters: [{ time: 0, title: 'Sample' }] }, tracks: { captions: 'course/sample.vtt' }
}

const reading = {
  id: 'i' + '2'.repeat(32), revisionId: '44444444-4444-4444-8444-444444444444',
  kind: 'reading', mime: 'application/pdf', title: 'Sample', info: { format: 'article' }
}
function fixture(user) {
  const reads = []
  const handler = createHandler({
    user: () => user,
    ownerId: identity => identity.email === owner.email ? owner.id : null,
    catalog() { reads.push('catalog'); return [{ items: [video, reading] }] },
    lesson(id) { reads.push(id); return { format: 'article', content: { title: 'Sample' }, internal: true } },
    state() { reads.push('state'); return {} },
    materials() { reads.push('materials'); return {} },
    readURL(key) { reads.push(key); return 'fixture-url' }
  })
  async function post(body) {
    const response = await handler(new Request('https://example.invalid/', {
      method: 'POST',
      headers: { Origin: 'https://tamayuz10x.com', Authorization: 'Bearer fixture' },
      body: JSON.stringify(body)
    }))
    assert.equal(response.headers.get('cache-control'), 'private, no-store')
    return { status: response.status, data: await response.json() }
  }
  return { post, reads }
}

test('All course operations require a verified owner before accessing content', async () => {
  for (const [user, status] of [
    [null, 401], [{ ...owner, is_anonymous: true }, 401],
    [{ ...owner, email_confirmed_at: null }, 403], [{ ...owner, email: 'changed@example.org' }, 403],
    [{ ...owner, id: '33333333-3333-4333-8333-333333333333' }, 403]
  ]) {
    const { post, reads } = fixture(user)
    for (const action of ['catalog', 'editor', 'media', 'lesson', 'extras', 'attachment', 'practice', 'explain',
      'outline', 'prepare', 'complete', 'publish', 'unpublish', 'discard']) {
      const response = await post({ action, draft: false, itemId: video.id, revisionId: video.revisionId })
      assert.equal(response.status, status, action)
      assert.deepEqual(response.data, { error: status === 401 ? 'sign_in' : 'owner_only' })
    }
    assert.deepEqual(reads, [])
  }
})

test('Owner can open a released video, with signing restricted to the current revision', async () => {
  const { post, reads } = fixture(owner)
  const { data } = await post({ action: 'catalog' })
  assert.equal(data.owner, true)
  assert.deepEqual(data.modules[0].items[0].info, { duration: 30 })
  assert.deepEqual(data.modules[0].items[1].info, reading.info)
  assert.equal('tracks' in data.modules[0].items[0], false)
  const request = { action: 'media', draft: false, itemId: video.id }
  assert.equal((await post({ ...request, revisionId: 'old' })).status, 404)
  assert.deepEqual(reads, ['catalog', 'catalog'])
  const response = await post({ ...request, revisionId: video.revisionId })
  assert.equal(response.status, 200)
  assert.equal('chapters' in response.data, false)
  assert.equal(response.data.captionsURL, 'fixture-url')
  assert.deepEqual(reads.slice(-2), [`course/${video.id}/${video.revisionId}.mp4`, video.tracks.captions])
})

test('A page is only available for its released reading and never signs a source file', async () => {
  const { post, reads } = fixture(owner)
  const request = { action: 'lesson', itemId: reading.id, revisionId: reading.revisionId }
  for (const other of [
    { itemId: video.id }, { revisionId: video.revisionId },
    { itemId: video.id, revisionId: video.revisionId }
  ]) assert.equal((await post({ ...request, ...other })).status, 404)
  assert.deepEqual(reads, ['catalog', 'catalog', 'catalog'])
  assert.deepEqual(await post(request), { status: 200, data: { format: 'article', content: { title: 'Sample' } } })
  assert.deepEqual(reads.slice(3), ['catalog', reading.revisionId])
})
