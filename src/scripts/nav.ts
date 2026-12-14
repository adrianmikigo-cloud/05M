const nav = document.querySelector<HTMLElement>('[data-nav]');
const progress = document.querySelector<HTMLElement>('[data-progress]');
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');
const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
const toTop = document.querySelector<HTMLButtonElement>('[data-back-to-top]');

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

function updateScrollState() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
  if (progress) progress.style.transform = `scaleX(${ratio})`;
  nav?.classList.toggle('is-scrolled', window.scrollY > 12);
  toTop?.classList.toggle('is-visible', window.scrollY > 640);
}

let ticking = false;
window.addEventListener(
  'scroll',
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateScrollState();
      ticking = false;
    });
  },
  { passive: true },
);
updateScrollState();

function setMenu(open: boolean) {
  menu?.classList.toggle('is-open', open);
  toggle?.setAttribute('aria-expanded', String(open));
  closeBtn?.setAttribute('aria-expanded', String(open));
  toggle?.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
  document.body.classList.toggle('menu-open', open);
}

toggle?.addEventListener('click', () => {
  setMenu(!(menu?.classList.contains('is-open') ?? false));
});
closeBtn?.addEventListener('click', () => setMenu(false));
menu?.addEventListener('click', (event) => {
  if ((event.target as Element).closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

// Podświetlenie aktywnej sekcji w nawigacji
const links = [...document.querySelectorAll<HTMLElement>('.nav-link')];
const sections = links
  .map((link) => document.getElementById(link.dataset.target ?? ''))
  .filter((section): section is HTMLElement => section !== null);

if ('IntersectionObserver' in window && sections.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle('is-active', link.dataset.target === entry.target.id);
        });
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((section) => spy.observe(section));
}

toTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });
});

function reduceMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
