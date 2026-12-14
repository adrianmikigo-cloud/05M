const root = document.documentElement;
root.classList.add('js');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.querySelector('#site-header');
const progressBar = document.querySelector('#scroll-progress-bar');
const hero = document.querySelector('.hero');
let scrollFrame = false;

function updateScrollState() {
  const scrollTop = window.scrollY || root.scrollTop;
  const scrollable = root.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (scrollTop / scrollable) * 100 : 0;

  header?.classList.toggle('is-scrolled', scrollTop > 24);
  if (progressBar) progressBar.style.width = `${progress}%`;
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

// Accessible small-screen navigation.
const menuToggle = document.querySelector('#menu-toggle');
const mainNav = document.querySelector('#main-nav');

function setMenuOpen(open) {
  if (!menuToggle || !mainNav) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Navigation schließen' : 'Navigation öffnen');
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

// Filter the real, selected field photos without hiding them from non-JS users.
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
      const category = card.dataset.category;
      const visible = filter === 'all'
        || category === filter
        || (filter === 'landschaft' && category === 'wasser');
      card.hidden = !visible;
      if (visible) {
        card.classList.remove('is-visible');
        window.setTimeout(() => card.classList.add('is-visible'), reducedMotion ? 0 : index * 32);
      }
    });
  });
});

// Native dialog photo viewer; closes with Escape and returns focus to the selected image.
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const lightboxTitle = document.querySelector('#lightbox-title');
const lightboxClose = lightbox?.querySelector('.lightbox__close');
let activeGalleryButton = null;

workCards.forEach((card) => {
  card.addEventListener('click', () => {
    if (!lightbox || !lightboxImage || !lightboxTitle || typeof lightbox.showModal !== 'function') return;
    activeGalleryButton = card;
    lightboxImage.src = card.dataset.lightboxImage || '';
    lightboxImage.alt = card.dataset.lightboxAlt || '';
    lightboxTitle.textContent = card.dataset.lightboxTitle || '';
    lightbox.showModal();
  });
});
lightboxClose?.addEventListener('click', () => lightbox?.close());
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox?.addEventListener('close', () => activeGalleryButton?.focus());
