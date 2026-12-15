const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setupMenu() {
  const toggle = document.querySelector<HTMLButtonElement>('.menu-button');
  const menu = document.querySelector<HTMLElement>('.menu-overlay');
  if (!toggle || !menu) return;
  const close = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Otwórz menu');
    menu.classList.remove('is-open');
    menu.setAttribute('inert', '');
    document.body.classList.remove('menu-open');
  };
  toggle.addEventListener('click', () => {
    const opening = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(opening));
    toggle.setAttribute('aria-label', opening ? 'Zamknij menu' : 'Otwórz menu');
    menu.classList.toggle('is-open', opening);
    if (opening) {
      menu.removeAttribute('inert');
      document.body.classList.add('menu-open');
      window.setTimeout(() => menu.querySelector<HTMLAnchorElement>('a')?.focus(), 250);
    } else close();
  });
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { close(); toggle.focus(); }
  });
}

function setupAppearanceDrawer() {
  const drawer = document.querySelector<HTMLDialogElement>('.style-drawer');
  const open = document.querySelector<HTMLButtonElement>('[data-open-appearance]');
  const closeButton = drawer?.querySelector<HTMLButtonElement>('[data-close-appearance]');
  const resetButton = drawer?.querySelector<HTMLButtonElement>('[data-reset-appearance]');
  if (!drawer || !open) return;
  const defaults = { layout: 'editorial', style: 'soft', palette: 'garden', 'body-font': 'dm', 'heading-font': 'playfair', 'body-size': 'large', 'heading-size': 'large' };
  const valid: Record<string, string[]> = {
    layout: ['editorial', 'wide', 'compact', 'split', 'showcase'],
    style: ['soft', 'clean', 'editorial', 'graphic'],
    palette: ['garden', 'rose', 'night', 'clay'],
    'body-font': ['dm', 'inter', 'manrope', 'lora', 'source', 'nunito', 'work', 'caveat', 'patrick', 'kalam'],
    'heading-font': ['playfair', 'lora', 'space', 'dm', 'cormorant', 'fraunces', 'caveat', 'marck', 'allura', 'kalam'],
    'body-size': ['small', 'normal', 'large', 'xlarge'],
    'heading-size': ['small', 'normal', 'large', 'xlarge'],
  };
  const dataKey = (setting: string) => setting.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
  const apply = (setting: string, value: string) => {
    if (!valid[setting]?.includes(value)) return;
    document.body.dataset[dataKey(setting)] = value;
    drawer.querySelectorAll<HTMLButtonElement>(`[data-setting="${setting}"]`).forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.value === value));
    });
  };
  const saveCurrent = () => {
    const current = Object.keys(defaults).reduce<Record<string, string>>((result, setting) => {
      result[setting] = document.body.dataset[dataKey(setting)] ?? defaults[setting as keyof typeof defaults];
      return result;
    }, {});
    try { localStorage.setItem('kwiaciarnia-flow02-look', JSON.stringify(current)); } catch { /* private browsing: preview still works for this visit */ }
  };
  try {
    const saved = JSON.parse(localStorage.getItem('kwiaciarnia-flow02-look') ?? '{}') as Record<string, string>;
    Object.entries(defaults).forEach(([setting, value]) => apply(setting, saved[setting] ?? value));
  } catch {
    Object.entries(defaults).forEach(([setting, value]) => apply(setting, value));
  }
  drawer.querySelectorAll<HTMLButtonElement>('[data-setting]').forEach((button) => {
    button.addEventListener('click', () => {
      const setting = button.dataset.setting;
      const value = button.dataset.value;
      if (!setting || !value) return;
      apply(setting, value);
      saveCurrent();
    });
  });
  const close = () => { if (drawer.open) drawer.close(); };
  open.addEventListener('click', () => {
    drawer.showModal();
    document.body.classList.add('drawer-open');
    closeButton?.focus();
  });
  closeButton?.addEventListener('click', close);
  drawer.addEventListener('click', (event) => { if (event.target === drawer) close(); });
  drawer.addEventListener('close', () => {
    document.body.classList.remove('drawer-open');
    open.focus();
  });
  resetButton?.addEventListener('click', () => {
    Object.entries(defaults).forEach(([setting, value]) => apply(setting, value));
    try { localStorage.removeItem('kwiaciarnia-flow02-look'); } catch { /* ignore storage restrictions */ }
  });
}

function setupLightbox() {
  const dialog = document.querySelector<HTMLDialogElement>('.lightbox');
  const tiles = [...document.querySelectorAll<HTMLButtonElement>('[data-gallery-item]')];
  const image = document.querySelector<HTMLImageElement>('[data-lightbox-image]');
  const caption = document.querySelector<HTMLElement>('[data-lightbox-caption]');
  const source = document.querySelector<HTMLAnchorElement>('[data-lightbox-source]');
  const counter = document.querySelector<HTMLElement>('[data-lightbox-counter]');
  if (!dialog || !tiles.length || !image || !caption || !source || !counter) return;
  let active = 0;
  const render = () => {
    const tile = tiles[active];
    const img = tile.querySelector<HTMLImageElement>('img');
    if (!img) return;
    image.src = tile.dataset.image ?? img.currentSrc ?? img.src;
    image.alt = img.alt;
    caption.textContent = tile.dataset.caption ?? '';
    source.href = tile.dataset.source ?? 'https://www.pexels.com/';
    counter.textContent = `${String(active + 1).padStart(2, '0')} / ${String(tiles.length).padStart(2, '0')}`;
  };
  const openAt = (index: number) => { active = index; render(); if (!dialog.open) dialog.showModal(); };
  const move = (direction: number) => { active = (active + direction + tiles.length) % tiles.length; render(); };
  tiles.forEach((tile, index) => tile.addEventListener('click', () => openAt(index)));
  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => move(-1));
  dialog.querySelector('[data-lightbox-next]')?.addEventListener('click', () => move(1));
  dialog.addEventListener('keydown', (event) => { if (event.key === 'ArrowLeft') move(-1); if (event.key === 'ArrowRight') move(1); });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => tiles[active]?.focus());
}

function setupGalleryRail() {
  const strip = document.querySelector<HTMLElement>('[data-gallery-rail]');
  const progress = document.querySelector<HTMLElement>('[data-rail-progress]');
  const count = document.querySelector<HTMLElement>('[data-rail-count]');
  if (!strip) return;
  const items = [...strip.querySelectorAll<HTMLElement>('[data-gallery-item]')];
  const move = (direction: number) => {
    const tile = items[0];
    if (!tile) return;
    const gap = Number.parseFloat(getComputedStyle(strip).columnGap || '18') || 18;
    strip.scrollBy({ left: direction * (tile.getBoundingClientRect().width + gap), behavior: reducedMotion ? 'instant' : 'smooth' });
  };
  document.querySelector('[data-rail-prev]')?.addEventListener('click', () => move(-1));
  document.querySelector('[data-rail-next]')?.addEventListener('click', () => move(1));
  let scheduled = false;
  const update = () => {
    const max = strip.scrollWidth - strip.clientWidth;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.max(0.12, strip.scrollLeft / max) : 1})`;
    const center = strip.scrollLeft + strip.clientWidth * 0.18;
    const active = Math.max(0, items.findIndex((tile) => tile.offsetLeft + tile.offsetWidth > center));
    if (count) count.textContent = `${String(active + 1).padStart(2, '0')} — ${String(items.length).padStart(2, '0')}`;
    scheduled = false;
  };
  strip.addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

function setupPointerEffects() {
  const cursor = document.querySelector<HTMLElement>('.cursor');
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  let x = -40, y = -40, targetX = -40, targetY = -40;
  if (cursor) {
    window.addEventListener('pointermove', (event) => { targetX = event.clientX; targetY = event.clientY; cursor.classList.add('is-active'); }, { passive: true });
    const follow = () => { x += (targetX - x) * .22; y += (targetY - y) * .22; cursor.style.left = `${x}px`; cursor.style.top = `${y}px`; requestAnimationFrame(follow); };
    requestAnimationFrame(follow);
    document.querySelectorAll('a,button,summary').forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
    });
  }
  if (reducedMotion) return;
  document.querySelectorAll<HTMLElement>('.magnetic').forEach((item) => {
    item.addEventListener('pointermove', (event) => {
      const rect = item.getBoundingClientRect();
      const dx = (event.clientX - rect.left - rect.width / 2) * .1;
      const dy = (event.clientY - rect.top - rect.height / 2) * .12;
      item.style.transform = `translate(${dx}px,${dy}px)`;
    });
    item.addEventListener('pointerleave', () => { item.style.transform = ''; });
  });
}

function setupClock() {
  const clock = document.querySelector<HTMLTimeElement>('#local-clock');
  const statusNodes = document.querySelectorAll<HTMLElement>('[data-open-status], [data-hero-status]');
  const update = () => {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('pl-PL', { timeZone: 'Europe/Warsaw', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(now);
    const hour = Number(parts.find((part) => part.type === 'hour')?.value ?? 0);
    const minute = Number(parts.find((part) => part.type === 'minute')?.value ?? 0);
    const day = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Warsaw', weekday: 'short' }).format(now);
    if (clock) clock.textContent = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${parts.find((part) => part.type === 'second')?.value ?? '00'}`;
    const weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(day);
    const open = (weekday && hour >= 8 && hour < 19) || (day === 'Sat' && hour >= 8 && hour < 15);
    statusNodes.forEach((node) => { node.textContent = node.hasAttribute('data-hero-status') && !open ? 'Zadzwoń i zapytaj' : open ? 'Otwarte teraz' : 'Teraz zamknięte'; });
  };
  update();
  window.setInterval(update, 1000);
}

setupMenu();
setupAppearanceDrawer();
setupLightbox();
setupGalleryRail();
setupPointerEffects();
setupClock();
