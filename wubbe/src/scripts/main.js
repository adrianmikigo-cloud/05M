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

// Native range input: mouse, touch, keyboard and assistive technology share one control.
const beforeAfterRanges = [...document.querySelectorAll('[data-before-after-range]')];
beforeAfterRanges.forEach((range) => {
  const comparison = range.closest('[data-before-after]');
  if (!comparison) return;

  const updateSplit = () => {
    const value = Math.max(0, Math.min(100, Number(range.value)));
    comparison.style.setProperty('--split', `${value}%`);
    range.setAttribute('aria-valuetext', `${value} Prozent der Vorher-Aufnahme sichtbar`);
  };

  range.addEventListener('input', updateSplit);
  updateSplit();
});

// Native dialog photo viewer with visible controls, keyboard arrows and touch swipes.
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const lightboxTitle = document.querySelector('#lightbox-title');
const lightboxStatus = document.querySelector('#lightbox-status');
const lightboxClose = lightbox?.querySelector('.lightbox__close');
const lightboxPrevious = lightbox?.querySelector('[data-lightbox-previous]');
const lightboxNext = lightbox?.querySelector('[data-lightbox-next]');
const lightboxStage = lightbox?.querySelector('.lightbox__stage');
let activeGalleryButton = null;
let dialogTrigger = null;
let touchStart = null;

function visibleGalleryCards() {
  return workCards.filter((card) => !card.hidden);
}

function showGalleryImage(card) {
  if (!lightbox || !lightboxImage || !lightboxTitle || typeof lightbox.showModal !== 'function') return;
  const visibleCards = visibleGalleryCards();
  const index = visibleCards.indexOf(card);
  activeGalleryButton = card;
  lightboxImage.src = card.dataset.lightboxImage || '';
  lightboxImage.alt = card.dataset.lightboxAlt || '';
  lightboxTitle.textContent = card.dataset.lightboxTitle || '';
  if (lightboxStatus) lightboxStatus.textContent = `Bild ${Math.max(index, 0) + 1} von ${visibleCards.length} · ← → oder wischen zum Blättern`;
  const canNavigate = visibleCards.length > 1;
  if (lightboxPrevious) lightboxPrevious.disabled = !canNavigate;
  if (lightboxNext) lightboxNext.disabled = !canNavigate;
}

function openGallery(card) {
  if (!lightbox || typeof lightbox.showModal !== 'function') return;
  dialogTrigger = card;
  showGalleryImage(card);
  lightbox.showModal();
}

function moveGallery(direction) {
  if (!lightbox?.open) return;
  const visibleCards = visibleGalleryCards();
  if (visibleCards.length < 2) return;
  let index = visibleCards.indexOf(activeGalleryButton);
  if (index < 0) index = direction > 0 ? -1 : 0;
  const nextIndex = (index + direction + visibleCards.length) % visibleCards.length;
  showGalleryImage(visibleCards[nextIndex]);
}

workCards.forEach((card) => card.addEventListener('click', () => openGallery(card)));
lightboxClose?.addEventListener('click', () => lightbox?.close());
lightboxPrevious?.addEventListener('click', () => moveGallery(-1));
lightboxNext?.addEventListener('click', () => moveGallery(1));
lightbox?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    moveGallery(-1);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    moveGallery(1);
  }
});
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox?.addEventListener('close', () => {
  dialogTrigger?.focus();
  dialogTrigger = null;
  activeGalleryButton = null;
  touchStart = null;
});

lightboxStage?.addEventListener('pointerdown', (event) => {
  if (event.pointerType !== 'touch' || event.target.closest('button')) return;
  touchStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
}, { passive: true });
lightboxStage?.addEventListener('pointerup', (event) => {
  if (!touchStart || touchStart.id !== event.pointerId) return;
  const deltaX = event.clientX - touchStart.x;
  const deltaY = event.clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(deltaX) >= 52 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
    moveGallery(deltaX < 0 ? 1 : -1);
  }
}, { passive: true });
lightboxStage?.addEventListener('pointercancel', () => { touchStart = null; }, { passive: true });
