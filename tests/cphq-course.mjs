// Uses the practice suite's local server, synthetic question bank and login.
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';

async function checkVideo(page, base, videos, captions) {
  const video = page.locator('video[controls]');
  await video.waitFor();
  // The bundled Chromium build may need VP9/Opus instead of H.264/AAC.
  // Require decoded frames and caption cues, not just a poster image.
  await video.evaluate(async node => {
    node.muted = true;
    node.textTracks[0].mode = 'hidden';
    await node.play();
  });
  await page.waitForFunction(() => {
    const node = document.querySelector('video');
    return node.videoWidth > 0 && node.currentTime > 0.15 && node.textTracks[0]?.cues?.length > 0;
  }, null, {timeout: 10000});
  const { movie, track } = await video.evaluate(node => {
    node.pause();
    return {movie: node.currentSrc, track: node.querySelector('track[src]').src};
  });
  const path = src => {
    const url = new URL(src);
    assert.equal(url.origin, base);
    return '.' + decodeURIComponent(url.pathname);
  };
  assert((await stat(path(movie))).size > 0, 'Empty lesson video');
  assert.match(await readFile(path(track), 'utf8'), /^WEBVTT[\s\S]*-->/);
  videos.add(path(movie));
  captions.add(path(track));

  const transcript = page.locator('details#transcript');
  if (!await transcript.evaluate(node => node.open)) await transcript.locator('summary').click();
  await page.locator('#transcript[open]').waitFor();
  assert((await transcript.innerText()).trim().length > 100, 'Missing lesson transcript');
}

export async function checkCourse({page, base, name, overflow, resetPractice, practiceState}) {
  const course = base + '/cphq-course.html';
  const quiz = page.locator('.course-quiz');
  const button = label => quiz.getByRole('button', {name: label, exact: true});
  const progress = count => page.locator('#progress-count').filter({hasText: count + ' of 9'}).waitFor();
  const overview = async () => {
    await page.locator('a[href="#overview"]:visible').first().click();
    await page.waitForURL(course + '#overview');
    await page.locator('#progress-count').waitFor();
  };

  for (const registered of [false, true]) {
    resetPractice();
    // Keep all guest marks while signing in. A different learner must start fresh.
    if (!registered) await page.evaluate(() => {localStorage.clear(); sessionStorage.clear();});
    if (registered) {
      await page.goto(base + '/account/login.html?lang=en&next=%2Fcphq-free.html');
      await page.locator('#email').fill('qa@tests.invalid');
      await page.locator('#password').fill('qa-valid-password');
      await page.locator('#submit').click();
      await page.waitForURL(base + '/cphq-free.html');
    } else {
      await page.goto(base + '/cphq-free.html');
    }
    const screenshot = async step => {
      if (!registered) await page.screenshot({path: `test-results/cphq/${name}-course-${step}.png`, fullPage: true});
    };
    await page.locator('a[href="/cphq-course.html"]').first().click();
    await page.waitForURL(course);
    await page.waitForFunction(() => Object.keys(localStorage).some(key =>
      key.startsWith('tamayuz-cphq:module-1:') && key.endsWith(localStorage.getItem('qa-session') ? ':qa-user' : ':guest')));
    await progress(0);
    const modules = page.locator('details.course-module');
    assert.equal(await modules.count(), 7);
    assert(await modules.first().evaluate(node => node.open), 'Module 1 should start expanded');
    await overflow();
    await screenshot('overview');
    await page.locator('#course-start').click();
    const videos = new Set(), captions = new Set();
    for (const activity of ['video-1','video-2','video-3','video-4','video-5','video-6','reading-1','reading-2']) {
      await page.waitForURL(course + '#module-1/' + activity);
      await page.locator('#complete').waitFor();
      if (activity === 'video-2') {
        await overview();
        await progress(1);
        await page.reload();
        await progress(1);
        await page.locator('#course-start').click();
        await page.waitForURL(course + '#module-1/video-2');
      }
      if (activity.startsWith('video-')) await checkVideo(page, base, videos, captions);
      if (activity === 'video-1' || activity === 'reading-1') await screenshot(activity);
      await overflow();
      await page.locator('#complete').click();
    }
    assert.equal(videos.size, 6);
    assert.equal(captions.size, 6);
    await page.waitForURL(course + '#module-1/quiz');
    await button('Start quiz').waitFor();
    await quiz.getByText(registered ? /Learner account.*20 of 20/ : /Guest.*5 of 5/).waitFor();
    assert.equal(practiceState().delivered, 0, 'Opening the module must not use a question');
    await overflow();
    await button('Start quiz').click();
    for (let i = 1; i <= 3; i++) {
      await quiz.getByRole('heading', {name: `Question ${i} of 3`, exact: true}).waitFor();
      assert.equal(practiceState().pending.domain, 1);
      assert.equal(await quiz.getByRole('radio').count(), 4);
      if (i === 1) await screenshot('quiz');
      await overflow();
      await quiz.getByRole('radio').nth(i === 2 ? 1 : 0).check();
      await button('Submit answer').click();
      await quiz.getByRole('heading', {name: i === 2 ? 'Review the correct answer' : 'Correct', exact: true}).waitFor();
      assert.equal(await quiz.locator('.cq-explanation').count(), 4);
      await overflow();
      await button(i === 3 ? 'View results' : 'Next question').click();
    }
    await quiz.locator('.cq-result').filter({hasText: '2 of 3'}).waitFor();
    await overflow();
    await page.reload();
    await quiz.locator('.cq-result').filter({hasText: '2 of 3'}).waitFor();
    await overview();
    await page.reload();
    await progress(9);
    await overflow();
    await screenshot('complete');
    assert.deepEqual(practiceState(), {delivered: 3, submitted: 3, pending: null});
    console.log(`${name} ${registered ? 'learner' : 'guest'} course: PASS (seven modules, six video playbacks with captions, two readings, quiz, resume, completion)`);
  }
}
