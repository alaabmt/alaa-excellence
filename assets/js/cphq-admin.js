import { createAuthClient } from '/assets/js/assessment-auth-client.js';

const $ = (id) => document.getElementById(id);
const errors = {
  login_required: 'Sign in with the authorized owner account.',
  admin_only: 'This account is not authorized for CPHQ administration.',
  admin_not_configured: 'Owner access has not been configured.',
  not_found: 'No question exists with this ID.',
  invalid_range: 'Choose a range of up to 100 consecutive IDs.',
  invalid_id: 'Enter a valid positive question ID.',
};
let client;
let generation = 0;
let searchGeneration = 0;

function text(tag, value, className) {
  const element = document.createElement(tag);
  element.textContent = String(value ?? '');
  if (className) element.className = className;
  return element;
}

function clear() {
  generation += 1;
  searchGeneration += 1;
  $('workspace').hidden = true;
  $('results').replaceChildren();
  $('preview').replaceChildren();
  $('detail').hidden = true;
  $('total').textContent = '—';
  $('published').textContent = '—';
  $('checked').textContent = '';
  $('register-panel').hidden = true;
  $('register-link').removeAttribute('href');
  $('search-status').textContent = '';
}

async function call(body) {
  const { data, error } = await client.auth.getSession();
  if (error || !data.session || data.session.user.is_anonymous) throw new Error('login_required');
  const result = await client.functions.invoke('cphq-admin', { body });
  if (result.error) {
    let payload;
    try { payload = await result.error.context?.json(); } catch { /* generic error */ }
    throw new Error(payload?.error || 'admin_unavailable');
  }
  return result.data;
}

function message(error) {
  return errors[error.message] || 'The administration service is unavailable. Try again after access is configured.';
}

function dateLabel(value) {
  if (!value) return 'Not recorded';
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? 'Not recorded' :
    new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Dubai' }).format(date) + ' UAE';
}

async function refreshAccess(session) {
  clear();
  const epoch = generation;
  $('login').hidden = Boolean(session);
  $('logout').hidden = !session;
  if (!session || session.user.is_anonymous) {
    $('login').hidden = false;
    $('access-status').textContent = errors.login_required;
    return;
  }
  $('access-status').textContent = 'Verifying owner access…';
  try {
    const data = await call({ action: 'summary' });
    if (epoch !== generation) return;
    $('total').textContent = data.total;
    $('published').textContent = data.published;
    $('checked').textContent = 'Database checked: ' + dateLabel(data.checked_at);
    $('access-status').textContent = 'Owner access verified by the server.';
    if (typeof data.register_url === 'string' && /^https:\/\/docs\.google\.com\/spreadsheets\/d\/[A-Za-z0-9_-]+\/edit\/?$/.test(data.register_url)) {
      $('register-link').href = data.register_url;
      $('register-panel').hidden = false;
    }
    $('workspace').hidden = false;
  } catch (error) {
    if (epoch === generation) $('access-status').textContent = message(error);
  }
}

async function preview(id) {
  const epoch = generation;
  const requestId = ++searchGeneration;
  $('detail').hidden = true;
  $('preview').replaceChildren();
  $('search-status').textContent = 'Loading question…';
  try {
    const { item, checked_at } = await call({ action: 'detail', id });
    if (epoch !== generation || requestId !== searchGeneration) return;
    const view = $('preview');
    view.append(text('p', 'ID ' + item.id + ' · Domain ' + item.domain_number + ' · ' + item.status));
    view.append(text('p', 'Record created: ' + dateLabel(item.created_at), 'muted'));
    view.append(text('p', item.task_label), text('h3', item.stem));
    if (Array.isArray(item.choices)) {
      item.choices.forEach((choice, index) => {
        const correct = index === item.correct_index;
        const block = text('div', '', 'option' + (correct ? ' correct' : ''));
        block.append(text('strong', String.fromCharCode(65 + index) + '. ' + choice + (correct ? ' — Stored key' : '')));
        block.append(text('p', Array.isArray(item.rationales) ? item.rationales[index] || 'No explanation recorded.' : 'No explanation recorded.'));
        view.append(block);
      });
    } else view.append(text('p', 'Options are not available in the expected format.'));
    view.append(text('h3', 'Learning point'), text('p', item.lesson || 'Not recorded'));
    view.append(text('p', 'Database checked: ' + dateLabel(checked_at), 'muted'));
    view.append(text('p', 'This is the stored answer, not a new Mizan certification. Check the production register for audit evidence.', 'muted'));
    $('detail').hidden = false;
    $('detail').focus();
    $('search-status').textContent = 'Question found.';
  } catch (error) {
    if (epoch === generation && requestId === searchGeneration) $('search-status').textContent = message(error);
  }
}

async function list(body) {
  const epoch = generation;
  const requestId = ++searchGeneration;
  $('detail').hidden = true;
  $('preview').replaceChildren();
  $('results').replaceChildren();
  $('search-status').textContent = 'Searching…';
  try {
    const data = await call(body);
    if (epoch !== generation || requestId !== searchGeneration) return;
    for (const item of data.items) {
      const row = text('article', '', 'result');
      row.append(text('strong', 'ID ' + item.id + ' · Domain ' + item.domain_number + ' · ' + item.status));
      row.append(text('p', item.stem), text('p', 'Created: ' + dateLabel(item.created_at), 'muted'));
      const button = text('button', 'Preview question ' + item.id);
      button.type = 'button';
      button.addEventListener('click', () => void preview(item.id));
      row.append(button);
      $('results').append(row);
    }
    $('search-status').textContent = data.items.length + ' records found. Database checked: ' + dateLabel(data.checked_at);
  } catch (error) {
    if (epoch === generation && requestId === searchGeneration) $('search-status').textContent = message(error);
  }
}

$('range-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const from = Number($('from').value);
  const to = $('to').value ? Number($('to').value) : from;
  if (!Number.isSafeInteger(from) || !Number.isSafeInteger(to) || from < 1 || to < from || to - from >= 100) {
    $('search-status').textContent = errors.invalid_range;
    return;
  }
  void list({ action: 'list', from, to });
});
$('recent').addEventListener('click', () => void list({ action: 'list' }));
$('logout').addEventListener('click', async () => {
  clear();
  await client.auth.signOut();
});
try {
  client = await createAuthClient();
  client.auth.onAuthStateChange((_event, session) => {
    // Run async work outside the auth callback to avoid holding its lock.
    setTimeout(() => void refreshAccess(session), 0);
  });
} catch (error) {
  $('access-status').textContent = message(error);
  $('login').hidden = false;
}
