const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setupNavigation() {
  const toggle = document.querySelector<HTMLButtonElement>('.nav-toggle');
  const nav = document.querySelector<HTMLElement>('#mobile-nav');
  if (!toggle || !nav) return;
  const close = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Otwórz menu');
    nav.classList.remove('is-open');
    nav.setAttribute('inert', '');
    document.body.classList.remove('menu-open');
  };
  toggle.addEventListener('click', () => {
    const opening = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(opening));
    toggle.setAttribute('aria-label', opening ? 'Zamknij menu' : 'Otwórz menu');
    nav.classList.toggle('is-open', opening);
    if (opening) {
      nav.removeAttribute('inert');
      document.body.classList.add('menu-open');
      nav.querySelector<HTMLAnchorElement>('a')?.focus();
    } else close();
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { close(); toggle.focus(); }
  });
}

function setupMenuFilters() {
  const filters = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const cards = [...document.querySelectorAll<HTMLElement>('[data-menu-card]')];
  filters.forEach((filter) => filter.addEventListener('click', () => {
    const category = filter.dataset.filter ?? 'all';
    filters.forEach((button) => button.setAttribute('aria-pressed', String(button === filter)));
    cards.forEach((card) => {
      const visible = category === 'all' || card.dataset.category === category;
      card.hidden = !visible;
    });
  }));
}

function setupGallery() {
  const rail = document.querySelector<HTMLElement>('[data-gallery-rail]');
  const progress = document.querySelector<HTMLElement>('[data-gallery-progress]');
  const tiles = [...document.querySelectorAll<HTMLButtonElement>('[data-gallery-item]')];
  const dialog = document.querySelector<HTMLDialogElement>('.lightbox');
  const image = document.querySelector<HTMLImageElement>('[data-lightbox-image]');
  const caption = document.querySelector<HTMLElement>('[data-lightbox-caption]');
  const credit = document.querySelector<HTMLAnchorElement>('[data-lightbox-credit]');
  if (!rail || !tiles.length) return;
  const scroll = (direction: number) => {
    const first = tiles[0];
    const gap = Number.parseFloat(getComputedStyle(rail).columnGap || '20') || 20;
    rail.scrollBy({ left: direction * ((first?.getBoundingClientRect().width ?? 300) + gap), behavior: reducedMotion ? 'instant' : 'smooth' });
  };
  document.querySelector('[data-gallery-prev]')?.addEventListener('click', () => scroll(-1));
  document.querySelector('[data-gallery-next]')?.addEventListener('click', () => scroll(1));
  const updateProgress = () => {
    if (!progress) return;
    const max = rail.scrollWidth - rail.clientWidth;
    progress.style.transform = `scaleX(${max > 0 ? Math.max(.08, rail.scrollLeft / max) : 1})`;
  };
  rail.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  if (!dialog || !image || !caption || !credit) return;
  let previousFocus: HTMLElement | null = null;
  tiles.forEach((tile) => tile.addEventListener('click', () => {
    image.src = tile.dataset.src ?? '';
    image.alt = tile.dataset.alt ?? '';
    caption.textContent = image.alt;
    credit.href = tile.dataset.credit ?? 'https://www.pexels.com/';
    previousFocus = tile;
    dialog.showModal();
  }));
  const close = () => { if (dialog.open) dialog.close(); };
  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', close);
  dialog.addEventListener('click', (event) => { if (event.target === dialog) close(); });
  dialog.addEventListener('close', () => previousFocus?.focus());
}

setupNavigation();
setupMenuFilters();
setupGallery();
