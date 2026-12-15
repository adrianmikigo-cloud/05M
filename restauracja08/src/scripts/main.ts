const navToggle = document.querySelector<HTMLButtonElement>('.nav-toggle');
const mobileNav = document.querySelector<HTMLElement>('.mobile-nav');

function closeNav() {
  if (!navToggle || !mobileNav) return;
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Otwórz menu');
  mobileNav.inert = true;
  document.body.classList.remove('nav-open');
}

navToggle?.addEventListener('click', () => {
  if (!mobileNav) return;
  const open = navToggle.getAttribute('aria-expanded') !== 'true';
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
  mobileNav.inert = !open;
  document.body.classList.toggle('nav-open', open);
});
mobileNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));
window.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeNav(); });

const filters = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
const rows = document.querySelectorAll<HTMLElement>('[data-menu-item]');
filters.forEach((filter) => filter.addEventListener('click', () => {
  const category = filter.dataset.filter ?? 'all';
  filters.forEach((button) => {
    const active = button === filter;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  rows.forEach((row) => { row.hidden = category !== 'all' && row.dataset.kind !== category; });
}));

const revealElements = document.querySelectorAll<HTMLElement>('.intro, .menu-row, .kitchen__copy, .kitchen__image, .contact__left, .contact__right, .quote');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('in-view'));
}
