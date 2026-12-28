import { videos } from './cphq-lessons.js';
import { mountQuiz, watchLearner } from './cphq-course-quiz.js';

const $ = id => document.getElementById(id);
const homeTitle = document.title;
let storageKey;
const kinds = {
  video: { label: 'Video lessons', icon: 'video' },
  reading: { label: 'Readings', icon: 'read' },
  quiz: { label: 'Knowledge check', icon: 'quiz' },
};
const activities = [
  ...videos.map((video, i) => ({
    ...video, id: 'video-' + (i + 1), kind: 'video',
    file: '/assets/cphq/lesson-' + (i + 1),
    meta: Math.floor(video.duration / 60) + ':' + String(video.duration % 60).padStart(2, '0'),
  })),
  { id: 'reading-1', kind: 'reading', title: 'What does a confirmed referral tell us?', meta: '2 min' },
  { id: 'reading-2', kind: 'reading', title: 'Who follows up on Friday?', meta: '3 min' },
  { id: 'quiz', kind: 'quiz', title: 'Quality Leadership and Integration', meta: '3 questions' },
];
const byId = new Map(activities.map(item => [item.id, item]));
const href = item => '#module-1/' + item.id;
let current;
let leaveActivity;
let canSave = true;
let last;
let done = new Set();
let positions = {};

function make(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}

function icon(id) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(ns, 'use');
  use.setAttribute('href', '#i-' + id);
  svg.append(use);
  return svg;
}

// Only browser-local activity marks and video positions belong in this record.
// The practice service and its dedicated quiz client own all scoring.
function readProgress(restoreLast = false) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    if (Array.isArray(saved?.done)) {
      for (const id of saved.done) if (byId.has(id)) done.add(id);
    }
    if (restoreLast) last = byId.get(saved?.last) || last;
    for (const { id, duration } of activities) {
      if (done.has(id)) {
        delete positions[id];
        continue;
      }
      const time = saved?.positions?.[id];
      if ((current?.id !== id || positions[id] === undefined) &&
          Number.isFinite(time) && time > 0 && time < duration) positions[id] = time;
    }
  } catch {
    // Ignore an unreadable record. A failed write will show a local-only notice.
  }
}
function save() {
  if (!canSave || !storageKey) return;
  readProgress();
  try {
    localStorage.setItem(storageKey, JSON.stringify({ done: [...done], last: last?.id, positions }));
  } catch {
    canSave = false;
    for (const hint of document.querySelectorAll('.storage')) {
      hint.textContent = 'Storage is unavailable. Progress will last until you leave this page.';
      hint.classList.add('problem');
    }
  }
}

function selectProgress(id) {
  const key = 'tamayuz-cphq:module-1:v1:' + (id || 'guest');
  if (key === storageKey) return;
  const changed = Boolean(storageKey);
  if (changed && current?.kind === 'video') {
    leaveActivity?.();
    leaveActivity = null;
  }
  if (changed) {
    done.clear();
    positions = {};
    last = null;
  }
  storageKey = key;
  readProgress(!current && !last);
  if (current && changed && current.kind === 'video') {
    render(true);
    return;
  }
  if (current) {
    last = current;
    const player = document.querySelector('#activity-content video');
    if (player?.readyState && !player.currentTime && player.paused && positions[current.id]) {
      player.currentTime = positions[current.id];
    }
  }
  save();
  updateProgress();
}

function activityRow(item, compact) {
  const row = make('a', null, 'activity-row');
  row.href = href(item);
  const complete = done.has(item.id);
  if (item === current) row.setAttribute('aria-current', 'step');
  const title = item.kind === 'quiz' && compact ? 'Module quiz' : item.title;
  row.setAttribute('aria-label', [item.kind, title, item.meta, complete ? 'completed' : ''].filter(Boolean).join(', '));
  row.append(icon(complete ? 'check' : kinds[item.kind].icon), make('span', title));
  if (!compact) row.append(make('small', item.meta));
  return row;
}

function updateProgress() {
  const count = done.size;
  const total = activities.length;
  $('progress-count').textContent = count + ' of ' + total + ' activities';
  $('compact-count').textContent = count + ' of ' + total;
  $('percent').textContent = Math.round(100 * count / total) + '%';
  for (const bar of [$('progress'), $('compact-progress')]) {
    bar.max = total;
    bar.value = count;
  }
  const firstOpen = activities.find(item => !done.has(item.id));
  const resume = last && !done.has(last.id) ? last : firstOpen;
  $('course-start').href = href(resume || activities[0]);
  $('course-start').querySelector('span').textContent = !firstOpen ? 'Review module 1' :
    (last || count ? 'Resume module 1' : 'Start module 1');

  $('activities').replaceChildren();
  for (const [kind, info] of Object.entries(kinds)) {
    const group = activities.filter(item => item.kind === kind);
    $(kind + '-count').textContent = group.filter(item => done.has(item.id)).length + '/' + group.length;
    $('activities').append(make('h3', info.label, 'group-name'), ...group.map(item => activityRow(item, false)));
  }
  $('playlist').replaceChildren(...activities.map(item => activityRow(item, true)));
  if (!current) return;
  const next = activities[activities.indexOf(current) + 1];
  if (next) {
    $('complete').textContent = done.has(current.id) ?
      ({video: 'Next video', reading: 'Next reading', quiz: 'Open quiz'})[next.kind] :
      'Mark complete and continue';
  }
  const finish = $('finish');
  finish.hidden = current.kind !== 'quiz' || !done.has(current.id);
  if (!finish.hidden) {
    const link = make('a', firstOpen ? 'Continue module 1' : 'Back to course overview');
    link.href = firstOpen ? href(firstOpen) : '#overview';
    finish.replaceChildren(make('strong', firstOpen ?
      'Quiz complete. You still have activities to finish.' : 'Module 1 complete. You finished all nine activities.'), make('br'), link);
  }
}

function completeActivity(item) {
  done.add(item.id);
  delete positions[item.id];
  save();
  updateProgress();
}

function showVideo(item, parent) {
  const player = make('video');
  player.controls = true;
  player.poster = item.file + '.webp';
  player.preload = 'metadata';
  player.playsInline = true;
  player.setAttribute('aria-label', item.title);
  const captions = make('track');
  captions.kind = 'captions';
  captions.label = 'English';
  captions.srclang = 'en';
  captions.src = item.file + '.vtt';
  player.append(captions);
  const note = make('p', '', 'muted');
  note.setAttribute('role', 'status');
  const transcript = make('details');
  transcript.id = 'transcript';
  transcript.append(make('summary', 'Video transcript'), make('p', item.transcript));
  parent.append(player, note, transcript);
  const formats = player.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"') ?
    ['.mp4', '.webm'] : ['.webm', '.mp4'];
  const onError = () => {
    if (formats.length) {
      player.src = item.file + formats.shift();
      return;
    }
    note.textContent = 'The video could not play. Read the transcript below or reload to try again.';
    transcript.open = true;
  };
  player.addEventListener('error', onError);
  player.addEventListener('loadedmetadata', () => {
    const time = positions[item.id];
    if (time && time < player.duration - 1) player.currentTime = time;
  }, {once: true});
  function bookmark() {
    if (player.ended || done.has(item.id) || !player.readyState || !player.currentTime) return;
    const time = Math.floor(player.currentTime);
    if (time !== positions[item.id]) {
      positions[item.id] = time;
      save();
    }
  }
  player.addEventListener('timeupdate', bookmark);
  player.addEventListener('ended', () => {
    if (current !== item) return;
    completeActivity(item);
    note.textContent = 'Video complete. Continue when you’re ready.';
  });
  player.src = item.file + formats.shift();
  leaveActivity = () => {
    if (player.currentTime > 0) bookmark();
    player.pause();
    player.removeEventListener('error', onError);
    player.removeEventListener('timeupdate', bookmark);
    player.removeAttribute('src');
    player.load();
  };
}

function showActivity(item) {
  const index = activities.indexOf(item);
  const content = $('activity-content');
  $('activity-kind').textContent = item.kind === 'quiz' ? 'Knowledge check · 3 questions' :
    (item.kind === 'video' ? 'Video ' + (index + 1) + ' of ' + videos.length :
      'Reading ' + (index - videos.length + 1) + ' of 2') + ' · ' + item.meta;
  $('activity-title').textContent = item.title;
  $('lesson-actions').hidden = item.kind === 'quiz';
  $('previous').href = index ? href(activities[index - 1]) : '#overview';
  $('previous').textContent = index ? 'Previous activity' : 'Course overview';
  $('complete').onclick = () => {
    completeActivity(item);
    location.hash = href(activities[index + 1]);
  };
  if (item.kind === 'video') showVideo(item, content);
  if (item.kind === 'reading') content.append($(item.id).content.cloneNode(true));
  if (item.kind === 'quiz') {
    leaveActivity = mountQuiz(content, {
      domain: 1,
      onIdentity: selectProgress,
      onComplete: () => completeActivity(item),
    });
  }
  last = item;
  save();
}

function render(initial = false) {
  if (location.hash === '#main' && !initial) {
    $('main').focus();
    return;
  }
  leaveActivity?.();
  leaveActivity = null;
  $('activity-content').replaceChildren();
  current = byId.get(/^#module-1\/([a-z0-9-]+)$/.exec(location.hash)?.[1]);
  $('home').hidden = !!current;
  $('study').hidden = !current;
  document.title = current ? current.title + ' | CPHQ · Tamayuz 10X' : homeTitle;
  if (current) showActivity(current);
  updateProgress();
  if (!initial) {
    window.scrollTo(0, 0);
    (current ? $('activity-title') : document.querySelector('#home h1')).focus({preventScroll: true});
  }
}

const url = document.querySelector('link[rel="canonical"]').href;
$('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(url);
    $('share-status').textContent = 'Course link copied.';
  } catch {
    $('share-status').textContent = 'Copy this link ' + url;
  }
};
if (navigator.share) {
  $('share').hidden = false;
  $('share').onclick = async () => {
    try { await navigator.share({ title: homeTitle, url }); }
    catch (error) { if (error.name !== 'AbortError') $('share-status').textContent = 'Use Copy link to share this course.'; }
  };
}

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  $('main').focus();
  $('main').scrollIntoView();
});
render(true);
watchLearner(selectProgress).then(learner => selectProgress(learner.id), () => selectProgress(null));
window.addEventListener('storage', event => {
  if (event.key !== storageKey) return;
  const count = done.size;
  readProgress(!current);
  if (count !== done.size || !current) updateProgress();
});
window.addEventListener('hashchange', () => render());
