const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setupMobileMenu() {
  const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
  const menu = document.querySelector<HTMLElement>('#mobile-menu');
  if (!toggle || !menu) return;
  const close = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Otwórz menu');
    menu.classList.remove('is-open');
    menu.setAttribute('inert', '');
    document.body.classList.remove('menu-open');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
    menu.classList.toggle('is-open', open);
    if (open) { menu.removeAttribute('inert'); document.body.classList.add('menu-open'); menu.querySelector<HTMLAnchorElement>('a')?.focus(); }
    else close();
  });
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { close(); toggle.focus(); } });
}

function setupMenuFilters() {
  const filters = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const plates = [...document.querySelectorAll<HTMLElement>('[data-plate]')];
  filters.forEach((filter) => filter.addEventListener('click', () => {
    filters.forEach((button) => button.setAttribute('aria-pressed', String(button === filter)));
    const kind = filter.dataset.filter ?? 'all';
    plates.forEach((plate) => { plate.hidden = kind !== 'all' && plate.dataset.kind !== kind; });
  }));
}

function setupGallery() {
  const rail = document.querySelector<HTMLElement>('[data-gallery]');
  const progress = document.querySelector<HTMLElement>('[data-progress]');
  const tiles = [...document.querySelectorAll<HTMLButtonElement>('[data-gallery-item]')];
  const dialog = document.querySelector<HTMLDialogElement>('.lightbox');
  const image = document.querySelector<HTMLImageElement>('[data-lightbox-image]');
  const caption = document.querySelector<HTMLElement>('[data-lightbox-caption]');
  const credit = document.querySelector<HTMLAnchorElement>('[data-lightbox-credit]');
  if (!rail || !tiles.length) return;
  const scroll = (direction: number) => {
    const width = tiles[0].getBoundingClientRect().width;
    const gap = Number.parseFloat(getComputedStyle(rail).columnGap || '18') || 18;
    rail.scrollBy({ left: direction * (width + gap), behavior: reduceMotion ? 'instant' : 'smooth' });
  };
  document.querySelector('[data-prev]')?.addEventListener('click', () => scroll(-1));
  document.querySelector('[data-next]')?.addEventListener('click', () => scroll(1));
  const update = () => {
    if (!progress) return;
    const max = rail.scrollWidth - rail.clientWidth;
    progress.style.transform = `scaleX(${max > 0 ? Math.max(.08, rail.scrollLeft / max) : 1})`;
  };
  rail.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
  if (!dialog || !image || !caption || !credit) return;
  let active: HTMLElement | null = null;
  tiles.forEach((tile) => tile.addEventListener('click', () => {
    image.src = tile.dataset.src ?? '';
    image.alt = tile.dataset.alt ?? '';
    caption.textContent = image.alt;
    credit.href = tile.dataset.credit ?? 'https://www.pexels.com/';
    active = tile;
    dialog.showModal();
  }));
  const close = () => { if (dialog.open) dialog.close(); };
  dialog.querySelector('[data-close]')?.addEventListener('click', close);
  dialog.addEventListener('click', (event) => { if (event.target === dialog) close(); });
  dialog.addEventListener('close', () => active?.focus());
}

setupMobileMenu();
setupMenuFilters();
setupGallery();
