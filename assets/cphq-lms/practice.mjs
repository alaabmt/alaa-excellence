// Practice stays in this learner view. Question text and feedback are fetched only on demand.
export function mountPractice(root, { t, escape, onComplete, request: send, call = ({ action, ...params }) => send(action, params) }, selected='hqp', title, spec = {}) {
  const group = { title: title || t('أسئلة تدريبية', 'Practice questions') }
  const letters = 'ABCD'
  const label = t('تدريبات الدرس', 'Lesson practice')
  const e = value => escape(String(value ?? ''))
  const host = document.createElement('section')
  host.className = 'tx-study'
  host.setAttribute('aria-label', label)
  root.append(host)

  const englishOnly = selected.startsWith('practice-')
  let language = englishOnly ? 'en' : t('ar', 'en')
  let revision = 0
  let disposed = false
  let pending = false
  let error = ''

  function action(cmd, text, opts = '') {
    return `<button type="button" data-study="${cmd}" ${opts}>${text}</button>`
  }
  // Joined lessons share one attempt and score. Each source set keeps its own
  // existing question IDs, so the server still verifies membership per answer.
  async function loadPractice() {
    if (!spec.sets) return call({ action: 'practice', set: selected })
    const sets = spec.sets
    if (!Array.isArray(sets) || sets.length !== 2 || sets[0] !== selected ||
        new Set(sets).size !== sets.length ||
        !sets.every(id => typeof id === 'string' && /^practice-[1-7]-[1-9][0-9]?$/.test(id))) {
      throw new Error('Invalid practice sets')
    }
    const groups = await Promise.all(sets.map(set => call({ action: 'practice', set })))
    if (groups.some(g => !Array.isArray(g?.questions) || !g.questions.length)) {
      throw new Error('Practice unavailable')
    }
    const questions = groups.flatMap(g => g.questions)
    if (questions.length !== spec.count || new Set(questions.map(q => q.id)).size !== questions.length) {
      throw new Error('Incomplete practice')
    }
    return { questions }
  }

  // Interpret only plain paragraphs, lists and tabular data. Escape every cell.
  function blocks(value) {
    return String(value).trim().split(/\n{2,}/).map(block => {
      const lines = block.split('\n')
      if (lines.every(line => line.startsWith('• '))) {
        return '<ul>' + lines.map(line => '<li>' + e(line.slice(2)) + '</li>').join('') + '</ul>'
      }
      const rows = lines.map(line => line.split(' | '))
      if (rows.length > 1 && rows[0].length > 1 && rows.every(r => r.length === rows[0].length)) {
        const header = rows[0].map(cell => '<th scope="col">' + e(cell) + '</th>').join('')
        const body = rows.slice(1).map(([name, ...cells]) => '<tr><th scope="row">' + e(name) +
          '</th>' + cells.map(cell => '<td>' + e(cell) + '</td>').join('') + '</tr>').join('')
        return '<table><thead><tr>' + header + '</tr></thead><tbody>' + body + '</tbody></table>'
      }
      return '<p>' + e(block) + '</p>'
    }).join('')
  }

  function clinicResult(record) {
    const { clinic, choice, correct_index: answer, rationales, lesson, reference } = record
    const correct = choice === answer
    const options = rationales.map(([reason], index) => {
      const best = index === answer
      const picked = index === choice
      const mark = best ? ' · Best answer' : ''
      const status = best ? 'tx-study-right' : picked ? 'tx-study-wrong' : ''
      return `<p class="${status}"><strong>${letters[index]}${mark}${picked ? ' · Your choice' : ''}</strong> ${e(reason)}</p>`
    }).join('')
    return `<section class="tx-study-result tx-feedback tx-clinic" tabindex="-1" dir="ltr" lang="en" aria-label="Exam Clinic">
      <div class="tx-feedback-best"><h4>${correct ? 'Correct' : 'Best answer'} · ${letters[answer]}</h4></div>
      <div><h4>1. Identify the Problem</h4>${blocks(clinic.problem)}</div>
      <div><h4>2. Understand the Question</h4>${blocks(clinic.understand)}</div>
      <div><h4>3. Quality Professional Mindset</h4>${blocks(clinic.mindset)}</div>
      <div class="tx-analysis"><h4>4. Option Analysis</h4>${options}</div>
      <div class="tx-feedback-duel"><h4>5. Tie-Breaker</h4>${blocks(lesson[0])}</div>
      <div class="tx-feedback-best"><h4>6. Tamayuz Mind Rule</h4>${blocks(clinic.rule)}</div>
      ${reference ? `<small>${e(reference)}</small>` : ''}
    </section>`
  }

  function result(record) {
    if (englishOnly && record.clinic) return clinicResult(record)
    const { choice, correct_index: answer, lesson, rationales, term } = record
    const correct = choice === answer
    if (englishOnly) {
      const rival = record.competing_index
      const compare = Number.isInteger(rival) && letters[rival] && rival !== answer
        ? ` · ${letters[answer]} vs. ${letters[rival]}` : ''
      const others = rationales.map((pair, i) => i === answer || i === choice ? '' :
        `<p><bdi>${letters[i]}</bdi> ${e(pair[0])}</p>`).join('')
      return `<section class="tx-study-result tx-feedback" tabindex="-1" dir="ltr" lang="en">
        <div class="tx-feedback-best">
          <h4>${correct ? 'Correct' : 'Best answer'} · ${letters[answer]}</h4>
          <p>${e(rationales[answer][0])}</p>
        </div>
        ${correct ? '' : `<div class="tx-feedback-pick">
          <h4>Your choice · ${letters[choice]}</h4>
          <p>${e(rationales[choice][0])}</p>
        </div>`}
        ${lesson?.[0] ? `<div class="tx-feedback-duel">
          <h4>The deciding detail${compare}</h4><p>${e(lesson[0])}</p>
        </div>` : ''}
        <details><summary>Review the other ${correct ? 'three' : 'two'} choices</summary>${others}</details>
        ${record.reference ? `<small>${e(record.reference)}</small>` : ''}
      </section>`
    }
    const review = rationales.map((pair, i) =>
      `<p dir="rtl" lang="ar"><bdi dir="ltr">${letters[i]}</bdi> ${e(pair[0])}</p>`).join('')
    return `<section class="tx-study-result" tabindex="-1">
      <h4>${correct ? t('إجابة صحيحة', 'Correct') : t('الإجابة الصحيحة', 'Correct answer')} · <bdi>${letters[answer]}</bdi></h4>
      <p dir="rtl" lang="ar">${e(rationales[answer][0])}</p>
      ${term?.length ? `<strong dir="auto">${e(term[t(1, 0)] ?? term[0])}</strong>` : ''}
      ${lesson?.[0] ? `<p dir="rtl" lang="ar">${e(lesson[0])}</p>` : ''}
      <details><summary>${t('شرح الخيارات الأربعة', 'All answer explanations (Arabic)')}</summary>${review}</details>
    </section>`
  }
  function summary(group) {
    const total = group.items.length
    const score = group.records.filter(r => r.choice === r.correct_index).length
    const rows = group.records.map((record, i) => {
      const correct = record.choice === record.correct_index
      return action('review', `${i + 1} <span aria-hidden="true">${correct ? '✓' : '×'}</span>`,
        `data-index="${i}" class="${correct ? 'tx-study-right' : 'tx-study-wrong'}"
        aria-label="${t('مراجعة السؤال', 'Review question')} ${i + 1}، ${correct ? t('صحيح', 'correct') : t('غير صحيح', 'incorrect')}"`)
    })
    return `<h3 tabindex="-1">${e(group.title)}</h3>
      <p>${t('عدد الإجابات الصحيحة', 'Correct answers')} <strong><bdi dir="ltr">${score} / ${total}</bdi></strong></p>
      <p>${t('اختر رقمًا لمراجعة إجابتك والشرح.', 'Choose a number to review your answer and the explanation.')}</p>
      <div class="tx-study-review">${rows.join('')}</div>
      <div class="tx-study-actions">${action('reset', t('محاولة جديدة', 'Try again'), 'class="tx-study-primary"')}</div>`
  }
  function question(group) {
    const { index, items, records } = group
    const q = items[index]
    const record = records[index]
    const arabic = language === 'ar'
    const pair = value => e(value?.[arabic ? 1 : 0] || value?.[0])
    const stem = arabic ? q.ar || q.stem : q.stem
    const last = index === items.length - 1
    const disabled = pending ? ' disabled' : ''
    const choices = q.choices.map((choice, i) => {
      const chosen = (record?.choice ?? group.pick) === i
      const right = record?.correct_index === i
      const css = right ? 'tx-study-right' : record && chosen ? 'tx-study-wrong' : ''
      const mark = right ? t('الإجابة الصحيحة', 'Correct answer') : record && chosen ? t('إجابتك', 'Your answer') : ''
      return `<label class="${css}">
        <input type="radio" name="tx-study-answer" value="${i}" ${chosen ? 'checked' : ''}${record ? ' disabled' : disabled}>
        <span><bdi dir="ltr">${letters[i]}</bdi> ${pair(choice)}
          ${mark ? `<small lang="${t('ar','en')}" dir="auto">${mark}</small>` : ''}
        </span></label>`
    })
    const confirm = action('check', pending ? t('جارٍ التحقق…', 'Checking…') : t('تحقّق من الإجابة', 'Check answer'),
      'class="tx-study-primary"' + (pending || group.pick == null ? ' disabled' : ''))
    const next = action('next', last ? t('عرض النتيجة', 'See results') : t('التالي', 'Next'), 'class="tx-study-primary"')
    return `<div class="tx-study-top">
      <h3 tabindex="-1">${selected === 'a1' ? t('الموقف', 'Scenario') : t('السؤال', 'Question')}
        <bdi dir="ltr">${index + 1} / ${items.length}</bdi></h3>
      ${englishOnly ? '' : action('language', arabic ? 'English' : 'العربية', `lang="${arabic ? 'en' : 'ar'}"${disabled}`)}
    </div>
    <progress value="${records.length}" max="${items.length}" aria-label="${t('عدد الإجابات', 'Questions answered')}"></progress>
    <div dir="${arabic ? 'rtl' : 'ltr'}" lang="${language}">
      ${stem ? (spec.sets ? blocks(stem) : `<p>${e(stem)}</p>`) : ''}
      ${q.leader ? `<strong class="tx-study-leader">${pair(q.leader)}</strong>` : ''}
      <fieldset><legend>${pair(q.ask || q.task)}</legend>${choices.join('')}</fieldset>
    </div>
    ${record ? result(record) : ''}
    ${error ? `<p class="tx-study-warning" role="alert">${error}</p>` : ''}
    <div class="tx-study-actions">
      ${index ? action('back', t('السابق', 'Previous'), disabled) : ''}
      ${records.length === items.length && !last ? action('finish', t('النتيجة', 'Results')) : ''}
      ${record ? next : confirm}
    </div>`
  }
  function render(focus) {
    if (disposed) return
    let contents = ''
    if (group.items) contents = group.finished ? summary(group) : question(group)
    else if (error) contents = `<p role="alert" tabindex="-1">${error}</p>${action('retry',t('أعد المحاولة','Try again'))}`
    else contents = `<p role="status">${t('جارٍ تحميل التدريب…', 'Loading practice…')}</p>`
    host.innerHTML = `<div class="tx-study-body">${contents}</div>`
    const target = focus && host.querySelector(focus)
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: target.classList.contains('tx-feedback') ? 'start' : 'nearest' })
    }
  }

  async function request(group, checking) {
    const generation = ++revision
    error = ''
    pending = true
    render()
    let focus
    try {
      const choice = group.pick
      const response = checking
        ? await call({ action: 'explain', id: group.items[group.index].id, choice })
        : await loadPractice()
      if (disposed || generation !== revision) return
      if (checking) {
        if (![0,1,2,3].includes(response?.correct_index) || response.rationales?.length !== 4 ||
          !response.rationales.every(pair => typeof pair?.[0] === 'string')) throw new Error()
        if (spec.sets || response.clinic) {
          const c = response.clinic
          if (![c?.problem, c?.understand, c?.mindset, c?.rule, response.lesson?.[0]]
            .every(value => typeof value === 'string' && value.trim())) throw new Error()
        }
        group.records[group.index] = { ...response, choice }
        group.pick = null
        focus = '.tx-study-result'
      } else {
        const items = response?.questions
        if (!Array.isArray(items) || !items.length || !items.every(q => q?.id && Array.isArray(q.choices) &&
          q.choices.length === 4 && (q.task || q.ask))) throw new Error()
        Object.assign(group, { items, records: [], index: 0, pick: null, finished: false })
      }
    } catch {
      if (disposed || generation !== revision) return
      error = checking ? t('تعذّر التحقق من إجابتك. حاول مجددًا.', 'Could not check your answer. Please try again.')
        : t('تعذّر تحميل التدريب. تأكّد من تسجيل الدخول.', 'Could not load practice. Check that you are signed in.')
      focus = checking ? '[data-study="check"]' : '[data-study="retry"]'
    }
    pending = false
    render(focus)
    if (checking && !error && group.records.length === group.items.length) {
      const correct = group.records.filter(r => r.choice === r.correct_index).length
      onComplete?.({ correct, total: group.items.length })
    }
  }
  function change(event) {
    if (!group?.items || pending || group.records[group.index] || event.target.name !== 'tx-study-answer') return
    group.pick = Number(event.target.value)
    host.querySelector('[data-study="check"]').disabled = false
  }
  function click(event) {
    const button = event.target.closest('button[data-study]')
    if (!button || button.disabled || disposed) return
    const cmd = button.dataset.study
    if (pending) return
    error = ''
    if (cmd === 'retry') return void request(group, false)
    if (cmd === 'check' && group.pick != null && !group.records[group.index]) return void request(group, true)
    if (cmd === 'language') {
      language = language === 'ar' ? 'en' : 'ar'
      return render('[data-study="language"]')
    }
    if (cmd === 'back' && group.index > 0) group.index--
    if (cmd === 'next' && group.records[group.index]) {
      if (group.index + 1 === group.items.length) group.finished = true
      else group.index++
    }
    if (cmd === 'finish') group.finished = true
    if (cmd === 'review') {
      group.finished = false
      group.index = Number(button.dataset.index)
    }
    if (cmd === 'reset') Object.assign(group, { index: 0, records: [], finished: false })
    group.pick = null
    render('h3')
  }

  host.addEventListener('click', click)
  host.addEventListener('change', change)
  void request(group,false)
  return () => {
    disposed = true
    revision++
    host.removeEventListener('click', click)
    host.removeEventListener('change', change)
    host.remove()
  }
}
