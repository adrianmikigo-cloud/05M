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

const tabs = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
const cards = document.querySelectorAll<HTMLElement>('[data-menu-item]');
tabs.forEach((tab) => tab.addEventListener('click', () => {
  const kind = tab.dataset.filter ?? 'all';
  tabs.forEach((button) => {
    const active = button === tab;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  cards.forEach((card) => { card.hidden = kind !== 'all' && card.dataset.kind !== kind; });
}));

const revealElements = document.querySelectorAll<HTMLElement>('.welcome, .dish-card, .place__copy, .sweet-note__copy, .place__visual, .sweet-note figure');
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
