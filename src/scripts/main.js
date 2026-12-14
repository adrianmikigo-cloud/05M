const root = document.documentElement;
root.classList.add('js');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.querySelector('#site-header');
const progressBar = document.querySelector('#scroll-progress-bar');
const hero = document.querySelector('.hero');
const heroImage = document.querySelector('.hero__image');
let scrollFrame = false;

function updateScrollState() {
  const scrollTop = window.scrollY || root.scrollTop;
  const scrollable = root.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (scrollTop / scrollable) * 100 : 0;

  if (header) header.classList.toggle('is-scrolled', scrollTop > 24);
  if (progressBar) progressBar.style.width = `${progress}%`;
  if (heroImage && !reducedMotion) heroImage.style.setProperty('--parallax', `${Math.min(scrollTop * 0.12, 95)}px`);
  scrollFrame = false;
}

window.addEventListener('scroll', () => {
  if (!scrollFrame) {
    window.requestAnimationFrame(updateScrollState);
    scrollFrame = true;
  }
}, { passive: true });
updateScrollState();

if (hero && !reducedMotion) {
  hero.addEventListener('pointermove', (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    hero.style.setProperty('--pointer-x', `${x}%`);
    hero.style.setProperty('--pointer-y', `${y}%`);
  }, { passive: true });
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -38px 0px' });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Small-screen navigation
const menuToggle = document.querySelector('#menu-toggle');
const mainNav = document.querySelector('#main-nav');

function setMenuOpen(open) {
  if (!menuToggle || !mainNav) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
  mainNav.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
}

menuToggle?.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});
mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenuOpen(false);
});
document.addEventListener('click', (event) => {
  if (menuToggle?.getAttribute('aria-expanded') === 'true' && !mainNav?.contains(event.target) && !menuToggle.contains(event.target)) {
    setMenuOpen(false);
  }
});

// Gallery filters
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const workCards = [...document.querySelectorAll('.work-card[data-category]')];
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    workCards.forEach((card, index) => {
      const visible = filter === 'all' || card.dataset.category === filter;
      card.hidden = !visible;
      if (visible) {
        card.classList.remove('is-visible');
        window.setTimeout(() => card.classList.add('is-visible'), reducedMotion ? 0 : index * 32);
      }
    });
  });
});

// Native dialog lightbox
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const lightboxTitle = document.querySelector('#lightbox-title');
const lightboxClose = lightbox?.querySelector('.lightbox__close');

workCards.forEach((card) => {
  card.addEventListener('click', () => {
    if (!lightbox || !lightboxImage || !lightboxTitle) return;
    lightboxImage.src = card.dataset.lightboxImage || '';
    lightboxImage.alt = card.dataset.lightboxAlt || '';
    lightboxTitle.textContent = card.dataset.lightboxTitle || '';
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
  });
});
lightboxClose?.addEventListener('click', () => lightbox?.close());
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

// Demo contact panel and transparent front-end-only form
const contactPanel = document.querySelector('#contact-panel');
const openContactButton = document.querySelector('[data-open-contact]');
const closeContactButton = document.querySelector('[data-close-contact]');
const contactForm = document.querySelector('#contact-form');
const toast = document.querySelector('#site-toast');
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 4800);
}

openContactButton?.addEventListener('click', () => {
  if (!contactPanel) return;
  contactPanel.hidden = false;
  contactPanel.setAttribute('tabindex', '-1');
  contactPanel.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  window.setTimeout(() => contactPanel.querySelector('input')?.focus({ preventScroll: true }), reducedMotion ? 0 : 450);
});
closeContactButton?.addEventListener('click', () => {
  if (!contactPanel) return;
  contactPanel.hidden = true;
  openContactButton?.focus();
});
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  contactForm.reset();
  showToast('To wersja demonstracyjna — formularz nie wysyła danych.');
});
