// Comparsa degli elementi allo scroll, bordo dell'header e piccole demo dell'app.

const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add('in'));
}

const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Il check della sera: "Fatto" ↔ "✓ Fatto" con "Annulla" (D276). Parte già
// fatto, come nell'app quando si scrivono le due righe (D275).
const step = document.querySelector('[data-step]');
if (step) {
  const doBtn = step.querySelector('[data-step-do]');
  const done = step.querySelector('[data-step-done]');
  const toggle = (isDone) => {
    doBtn.hidden = isDone;
    done.hidden = !isDone;
    (isDone ? done.querySelector('button') : doBtn).focus();
  };
  doBtn.addEventListener('click', () => toggle(true));
  step.querySelector('[data-step-undo]').addEventListener('click', () => toggle(false));
}

// Il check serale: una sola faccina selezionata.
const moods = document.querySelectorAll('.moods button');
moods.forEach((btn) => {
  btn.addEventListener('click', () => {
    moods.forEach((b) => b.setAttribute('aria-checked', String(b === btn)));
  });
});
