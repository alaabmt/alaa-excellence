/* Public original learning exercise only; no examination or account integration. */
for (const form of document.querySelectorAll('#mindset-lab form.mindset-case')) {
  const feedback = form.querySelector('.mindset-feedback');
  const clear = () => { feedback.textContent = ''; feedback.hidden = true; };
  form.addEventListener('submit', event => {
    event.preventDefault();
    const selected = form.querySelector('input[name="choice"]:checked');
    if (!selected || !['0','1','2'].includes(selected.value)) return;
    const source = form.querySelector('[data-feedback="' + selected.value + '"]');
    if (!source) return;
    feedback.textContent = source.textContent;
    feedback.hidden = false;
  });
  form.addEventListener('change', clear);
  form.addEventListener('reset', clear);
}
