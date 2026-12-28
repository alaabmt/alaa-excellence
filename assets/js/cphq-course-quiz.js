// Only the existing practice service selects questions and evaluates answers.
// Keep the running tally in this browser. Never persist items or explanations.
const PRACTICE = 'https://dqrsjhcfmpjhcxvtxosy.supabase.co/functions/v1/';
const GUEST_KEY = 'cphq-guest-token-v2';
const TOTAL = 3;
const RESET = 'The daily limit resets at 00:00 UTC (4 a.m. in the UAE).';
let sharedClient;

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(label, action) {
  const node = el('button', label, 'cq-button');
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function link(label, href) {
  const node = el('a', label);
  node.href = href;
  return node;
}

function guestIdentity() {
  try {
    let token = localStorage.getItem(GUEST_KEY);
    if (!/^[0-9a-f]{64}$/.test(token || '')) {
      token = Array.from(crypto.getRandomValues(new Uint8Array(32)), byte =>
        byte.toString(16).padStart(2, '0')
      ).join('');
      localStorage.setItem(GUEST_KEY, token);
    }
    return token;
  } catch {
    throw new Error('storage_unavailable');
  }
}

function restore(key) {
  try {
    const score = JSON.parse(localStorage.getItem(key));
    if (Number.isInteger(score?.answered) && score.answered >= 0 && score.answered <= TOTAL &&
        Number.isInteger(score.correct) && score.correct >= 0 && score.correct <= score.answered) {
      return { answered: score.answered, correct: score.correct };
    }
  } catch {
    // Signed-in learners can still finish the quiz without persistent local storage.
  }
  return { answered: 0, correct: 0 };
}

const messages = {
  storage_unavailable: 'Allow browser storage or sign in to take this quiz.',
  invalid_session: 'Your session expired. Sign in again to continue.',
  login_required: 'Sign in again to continue with your learner account.',
  daily_limit: 'You’ve used today’s practice allowance. ' + RESET,
  domain_completed_today: 'You’ve seen all available questions in this domain today. ' + RESET,
  question_not_delivered: 'This question has expired. Resume your quiz to get another one.',
  already_answered: 'An answer was already recorded for this question. Resume your quiz to continue.',
  question_unavailable: 'This question is no longer available. Check for another question.',
  origin_not_allowed: 'The quiz is available on the Tamayuz 10X website.',
};

function userId(session) {
  return session?.user && !session.user.is_anonymous ? session.user.id : null;
}

// A single client tracks the signed-in learner for both the course and quiz.
export async function watchLearner(onChange) {
  let timer;
  try {
    sharedClient ??= import('/assets/js/assessment-auth-client.js').then(api => api.createAuthClient());
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('account_unavailable')), 12000);
    });
    const { auth } = await Promise.race([sharedClient, timeout]);
    const { data, error } = await Promise.race([auth.getSession(), timeout]);
    if (error) throw error;
    const { data: { subscription } } = auth.onAuthStateChange((_, session) => {
      setTimeout(() => onChange(userId(session)), 0);
    });
    return { auth, subscription, id: userId(data.session) };
  } catch (error) {
    sharedClient = null;
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

function validFour(values) {
  return Array.isArray(values) && values.length === 4 &&
    values.every(text => typeof text === 'string');
}

/** Mount one module quiz. Call the returned cleanup function when leaving the lesson. */
export function mountQuiz(element, { domain = 1, onComplete, onProgress, onIdentity } = {}) {
  const root = el('section', undefined, 'course-quiz');
  root.setAttribute('aria-label', 'Module quiz');
  const status = el('p', '', 'cq-status');
  status.setAttribute('role', 'status');
  const body = el('div');
  root.append(status, body);
  element.replaceChildren(root);

  const nextURL = encodeURIComponent('/cphq-course.html#module-' + domain + '/quiz');
  const signIn = () => link('Sign in', '/account/login.html?lang=en&next=' + nextURL);
  const notice = text => el('p', text, 'cq-notice');
  let auth, subscription, account, token, key, score;
  let closed = false;
  let controller;

  function display(title, children, focus = true) {
    const heading = el('h2', title);
    heading.tabIndex = -1;
    status.textContent = '';
    body.replaceChildren(heading, ...children);
    if (focus) heading.focus();
  }

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(score));
    } catch {
      status.textContent = 'Your score is available until you leave this page.';
    }
  }

  function problem(error, retry) {
    const code = error.message;
    const controls = [notice(messages[code] || 'We couldn’t reach the practice service. Check your connection and try again.')];
    if (['invalid_session', 'login_required', 'storage_unavailable'].includes(code)) {
      controls.push(signIn());
    } else if (code === 'origin_not_allowed') {
      controls.push(link('Open the quiz on Tamayuz 10X', 'https://tamayuz10x.com' + decodeURIComponent(nextURL)));
    } else {
      controls.push(button('Try again', messages[code] ? intro : retry));
      if (!account) controls.push(signIn());
    }
    display('Quiz paused', controls);
  }

  // Never let a late response update a different lesson, identity, or attempt.
  async function request(data, progress, receive, failed) {
    if (closed || controller) return;
    const current = new AbortController();
    controller = current;
    const timer = setTimeout(() => current.abort(), 20000);
    status.textContent = progress;
    body.replaceChildren();
    const registered = !!account;
    const headers = { 'Content-Type': 'application/json' };
    let result, failure;
    try {
      if (registered) {
        const { data: sessionData, error } = await auth.getSession();
        if (error || userId(sessionData?.session) !== account) throw new Error('invalid_session');
        headers.Authorization = 'Bearer ' + sessionData.session.access_token;
      } else {
        data.guest_token = token;
      }
      const route = registered ? 'cphq-practice' : 'cphq-guest';
      const response = await fetch(PRACTICE + route, {
        method: 'POST', headers, body: JSON.stringify(data), signal: current.signal,
        cache: 'no-store', credentials: 'omit',
      });
      result = await response.json();
      if (result?.error || !response.ok || !result) throw new Error(result?.error || 'request_failed');
    } catch (error) {
      failure = error;
    } finally {
      clearTimeout(timer);
    }
    if (closed || controller !== current) return;
    controller = null;
    if (failure) failed(failure);
    else receive(result);
  }

  function intro() {
    request({ action: 'status' }, 'Checking your practice allowance…', info => {
      const limit = info.limit ?? (account ? 20 : 5);
      const fresh = Array.isArray(info.domains)
        ? info.domains.find(item => item?.domain === domain)?.available
        : undefined;
      const counts = [info.remaining, info.delivered, info.answered, limit, fresh];
      if (!counts.every(n => Number.isSafeInteger(n) && n >= 0) ||
          info.remaining > limit || info.answered > info.delivered) {
        problem(new Error('request_failed'), intro);
        return;
      }
      const pending = info.delivered > info.answered;
      const complete = score.answered === TOTAL;
      const count = complete ? 0 : score.answered;
      const nodes = [];
      if (complete) nodes.push(resultText());
      else if (count) nodes.push(el('p', count + ' of ' + TOTAL + ' questions answered in this browser.'));
      nodes.push(
        el('p', 'Choose the best answer to each of three questions from the Domain ' + domain +
          ' practice bank. After you submit, you’ll see why each option is right or wrong.'),
        el('p', (account ? 'Learner account' : 'Guest') + ' · ' + info.remaining + ' of ' +
          limit + ' new questions left today', 'cq-meta'),
        el('p', 'Each new question you open counts toward your daily practice limit. ' + RESET, 'cq-small')
      );
      if (pending) {
        nodes.push(notice('You have an unanswered practice question. Reopening it won’t use another place.'));
      }
      if (!pending && (!info.remaining || fresh === 0)) {
        nodes.push(notice(!info.remaining ? 'You’ve used today’s allowance.' :
          'There are no new questions in this domain today.'), button('Check availability', intro));
      } else {
        if (Math.min(info.remaining, fresh) + Number(pending) < TOTAL - count) {
          nodes.push(notice('You can start now and finish in this browser after the daily reset.'));
        }
        nodes.push(button(complete ? 'Retake quiz' : count ? 'Resume quiz' : 'Start quiz', next));
      }
      if (!account) nodes.push(signIn());
      display(complete ? 'Quiz complete' : 'Module ' + domain + ' quiz', nodes, false);
    }, error => problem(error, intro));
  }

  function next() {
    request({ action: 'next', domain }, 'Loading your question…', question => {
      if (question.domain !== domain) {
        display('Finish your open question', [
          notice('You have a question waiting in another domain. Answer it in practice, then return here. It won’t count toward your quiz score.'),
          link('Open practice', account ? '/cphq-registered.html' : '/cphq-guest.html'),
          button('Check again', intro),
        ]);
        return;
      }
      if (!Number.isSafeInteger(question.id) || question.id <= 0 || !validFour(question.options) ||
          typeof question.question !== 'string' || !question.question.trim()) {
        problem(new Error('question_unavailable'), intro);
        return;
      }
      // Preserve the prior score until the retake actually begins.
      if (score.answered === TOTAL) {
        score = { answered: 0, correct: 0 };
        save();
      }
      const form = el('form');
      const fieldset = el('fieldset');
      fieldset.append(el('legend', question.question));
      question.options.forEach((option, index) => {
        const label = el('label', undefined, 'cq-choice');
        const input = el('input');
        input.type = 'radio';
        input.name = 'answer';
        input.value = String(index);
        input.required = true;
        label.append(input, el('span', 'ABCD'[index] + '. ' + option));
        fieldset.append(label);
      });
      const submit = el('button', 'Submit answer', 'cq-button');
      submit.type = 'submit';
      form.append(fieldset, submit);
      form.addEventListener('submit', event => {
        event.preventDefault();
        const selected = form.querySelector('input:checked');
        if (!selected || controller || closed) return;
        submit.disabled = true;
        fieldset.disabled = true;
        check(question, Number(selected.value));
      });
      display('Question ' + (score.answered + 1) + ' of ' + TOTAL, [
        el('p', question.task, 'cq-meta'), form,
      ]);
    }, error => problem(error, next));
  }

  function check(question, selected) {
    const retry = () => check(question, selected);
    request({
      action: 'submit', question_id: question.id, selected_index: selected,
    }, 'Checking your answer…', answer => {
      if (!Number.isInteger(answer.correct_index) || answer.correct_index < 0 || answer.correct_index > 3 ||
          answer.is_correct !== (answer.correct_index === selected) || !validFour(answer.rationales)) {
        problem(new Error('request_failed'), retry);
        return;
      }
      score.answered += 1;
      if (answer.is_correct) score.correct += 1;
      const complete = score.answered === TOTAL;
      const nodes = [el('p', question.question, 'cq-stem')];
      question.options.forEach((choice, index) => {
        const correct = index === answer.correct_index;
        const item = el('div', undefined, 'cq-explanation' + (correct ? ' cq-correct' : ''));
        if (correct || index === selected) {
          item.append(el('p', correct ? (index === selected ? 'Your answer · Correct' : 'Correct answer') :
            'Your answer', 'cq-meta'));
        }
        item.append(el('strong', 'ABCD'[index] + '. ' + choice), el('p', answer.rationales[index]));
        nodes.push(item);
      });
      if (typeof answer.lesson === 'string' && answer.lesson.trim()) {
        nodes.push(el('h3', 'Key takeaway'), el('p', answer.lesson));
      }
      if (complete) {
        nodes.push(button('View results', () => display('Quiz complete', [
          resultText(), el('p', 'A new attempt shares your daily practice limit.'), button('Retake quiz', next),
        ])));
      } else if (answer.remaining === 0) {
        nodes.push(notice('Continue in this browser after your daily reset. ' + RESET), button('Check availability', intro));
      } else {
        nodes.push(button('Next question', next));
      }
      display(answer.is_correct ? 'Correct' : 'Review the correct answer', nodes);
      save();
      onProgress?.({ ...score, total: TOTAL });
      if (complete) onComplete?.({ correct: score.correct, total: TOTAL });
    }, error => problem(error, retry));
  }

  function resultText() {
    return el('p', 'You answered ' + score.correct + ' of ' + TOTAL + ' questions correctly.', 'cq-result');
  }

  function setIdentity(id) {
    if (closed || id === account) return;
    controller?.abort();
    controller = null;
    account = id;
    onIdentity?.(id);
    try {
      token = account ? null : guestIdentity();
    } catch (error) {
      problem(error, intro);
      return;
    }
    key = 'cphq-course-quiz-v1:' + domain + ':' + (account || 'guest');
    score = restore(key);
    if (score.answered && score.answered < TOTAL) onProgress?.({ ...score, total: TOTAL });
    intro();
  }

  async function connect() {
    status.textContent = 'Checking your learner account…';
    body.replaceChildren();
    try {
      const learner = await watchLearner(setIdentity);
      if (closed) return learner.subscription.unsubscribe();
      auth = learner.auth;
      subscription = learner.subscription;
      setIdentity(learner.id);
    } catch {
      if (closed) return;
      display('Module ' + domain + ' quiz', [
        notice('We couldn’t check your account. Try again or use your guest allowance.'),
        button('Try again', connect), button('Continue as guest', () => setIdentity(null)),
      ], false);
    }
  }

  connect();
  return () => {
    closed = true;
    controller?.abort();
    subscription?.unsubscribe();
    root.remove();
  };
}
