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

// Il check della sera: "Fatto" è un pulsante con il cerchio a destra; fatto,
// lo stesso pulsante arancio con il cerchio pieno dice "Annulla" e un tocco
// toglie la spunta (D294). Parte già fatto.
const stepBtn = document.querySelector('[data-step-toggle]');
if (stepBtn) {
  const label = stepBtn.querySelector('[data-step-label]');
  stepBtn.addEventListener('click', () => {
    const done = stepBtn.getAttribute('aria-pressed') !== 'true';
    stepBtn.setAttribute('aria-pressed', String(done));
    label.textContent = done ? stepBtn.dataset.undo : stepBtn.dataset.do;
  });
}

// Il check serale: una sola faccina selezionata.
const moods = document.querySelectorAll('.moods button');
moods.forEach((btn) => {
  btn.addEventListener('click', () => {
    moods.forEach((b) => b.setAttribute('aria-checked', String(b === btn)));
  });
});
