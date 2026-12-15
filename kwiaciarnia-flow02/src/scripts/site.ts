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
  const defaults = { layout: 'editorial', style: 'soft', palette: 'garden', 'body-font': 'dm', 'heading-font': 'playfair', 'body-size': 'xlarge', 'heading-size': 'large' };
  const valid: Record<string, string[]> = {
    layout: ['editorial', 'wide', 'compact', 'split', 'showcase'],
    style: ['soft', 'clean', 'editorial', 'graphic'],
    palette: ['garden', 'rose', 'night', 'clay'],
    'body-font': ['dm', 'inter', 'manrope', 'lora', 'source', 'nunito', 'work', 'caveat', 'patrick', 'kalam'],
    'heading-font': ['playfair', 'lora', 'space', 'dm', 'cormorant', 'fraunces', 'caveat', 'marck', 'allura', 'kalam'],
    'body-size': ['small', 'normal', 'large', 'xlarge', 'xxlarge', 'xxxlarge'],
    'heading-size': ['small', 'normal', 'large', 'xlarge', 'xxlarge', 'xxxlarge'],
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
    if (saved['body-size'] === 'large') saved['body-size'] = 'xlarge';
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

function setupContentEditor() {
  const textInputs = [...document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-content-edit]')];
  const imageInputs = [...document.querySelectorAll<HTMLInputElement>('[data-content-image-edit]')];
  const altInputs = [...document.querySelectorAll<HTMLInputElement>('[data-content-alt-edit]')];
  const sourceInputs = [...document.querySelectorAll<HTMLInputElement>('[data-content-source-edit]')];
  const sectionInputs = [...document.querySelectorAll<HTMLInputElement>('[data-section-toggle]')];
  if (!textInputs.length && !imageInputs.length && !altInputs.length && !sourceInputs.length && !sectionInputs.length) return;

  const textTargets = new Map<string, HTMLElement>();
  const originalMarkup = new Map<HTMLElement, string>();
  const originalImages = new Map<HTMLImageElement, string>();
  const originalImageAlts = new Map<HTMLImageElement, string>();
  const originalTextValues = new Map<HTMLInputElement | HTMLTextAreaElement, string>();
  const originalImageInputValues = new Map<HTMLInputElement, string>();
  const originalSources = new Map<HTMLElement, string>();
  const originalSourceInputValues = new Map<HTMLInputElement, string>();
  const savedContent: Record<string, string> = {};
  const originalGalleryImages = new Map<HTMLElement, string>();
  const savedSections: Record<string, boolean> = {};
  const readStored = (key: string): Record<string, unknown> => {
    try {
      const result = JSON.parse(localStorage.getItem(key) ?? '{}');
      return result && typeof result === 'object' ? result as Record<string, unknown> : {};
    } catch { return {}; }
  };
  const contentData = readStored('kwiaciarnia-flow02-content');
  const sectionData = readStored('kwiaciarnia-flow02-sections');
  const findTextTarget = (key: string) => document.querySelector<HTMLElement>(`[data-content-text="${key}"]`);
  const applyText = (key: string, value: string) => {
    const target = textTargets.get(key) ?? findTextTarget(key);
    if (!target) return;
    target.textContent = value;
    target.classList.add('is-content-edited');
    const galleryTile = target.closest<HTMLElement>('[data-gallery-item]');
    if (galleryTile) {
      galleryTile.dataset.caption = value;
      galleryTile.setAttribute('aria-label', `Powiększ zdjęcie: ${value}`);
    }
  };
  const validImageUrl = (value: string) => {
    try {
      const parsed = new URL(value.trim(), window.location.href);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : null;
    } catch { return null; }
  };
  const applyImage = (key: string, value: string) => {
    const image = document.querySelector<HTMLImageElement>(`[data-content-image="${key}"]`);
    const url = validImageUrl(value);
    if (!image || !url) return false;
    image.src = url;
    image.loading = 'eager';
    const imageFrame = image.closest<HTMLElement>('[data-hero-slide], .offer-card__image, [data-gallery-item], .studio__photo, .manifesto__image');
    imageFrame?.classList.add('has-custom-image');
    originalImages.set(image, originalImages.get(image) ?? image.getAttribute('src') ?? url);
    const galleryTile = image.closest<HTMLElement>('[data-gallery-item]');
    if (galleryTile) {
      originalGalleryImages.set(galleryTile, originalGalleryImages.get(galleryTile) ?? galleryTile.dataset.image ?? url);
      galleryTile.dataset.image = url;
    }
    return true;
  };

  textInputs.forEach((input) => {
    const key = input.dataset.contentEdit;
    if (!key) return;
    const target = findTextTarget(key);
    if (!target) return;
    textTargets.set(key, target);
    if (!originalMarkup.has(target)) originalMarkup.set(target, target.innerHTML);
    if (!input.value) input.value = target.textContent?.trim() ?? '';
    originalTextValues.set(input, input.value);
    if (typeof contentData[key] === 'string') {
      input.value = contentData[key] as string;
      applyText(key, input.value);
      savedContent[key] = input.value;
    }
    input.addEventListener('input', () => {
      applyText(key, input.value);
      savedContent[key] = input.value;
      try { localStorage.setItem('kwiaciarnia-flow02-content', JSON.stringify(savedContent)); } catch { /* Preview still works without storage. */ }
    });
  });

  altInputs.forEach((input) => {
    const key = input.dataset.contentAltEdit;
    const image = key ? document.querySelector<HTMLImageElement>(`[data-content-image="${key}"]`) : null;
    if (!key || !image) return;
    originalImageAlts.set(image, originalImageAlts.get(image) ?? image.alt);
    if (!input.value) input.value = image.alt;
    originalTextValues.set(input, input.value);
    if (typeof contentData[`alt:${key}`] === 'string') {
      input.value = contentData[`alt:${key}`] as string;
      image.alt = input.value;
      savedContent[`alt:${key}`] = input.value;
    }
    input.addEventListener('input', () => {
      image.alt = input.value.trim();
      savedContent[`alt:${key}`] = input.value;
      try { localStorage.setItem('kwiaciarnia-flow02-content', JSON.stringify(savedContent)); } catch { /* Preview still works without storage. */ }
    });
  });

  imageInputs.forEach((input) => {
    const key = input.dataset.contentImageEdit;
    if (!key) return;
    const image = document.querySelector<HTMLImageElement>(`[data-content-image="${key}"]`);
    if (!image) return;
    const original = image.getAttribute('src') ?? image.src;
    originalImages.set(image, original);
    originalImageAlts.set(image, originalImageAlts.get(image) ?? image.alt);
    if (!input.value) input.value = original;
    originalImageInputValues.set(input, input.value);
    if (typeof contentData[`image:${key}`] === 'string') {
      input.value = contentData[`image:${key}`] as string;
      if (applyImage(key, input.value)) savedContent[`image:${key}`] = input.value;
    }
    const update = () => {
      const url = validImageUrl(input.value);
      if (!url) { input.setCustomValidity('Wpisz pełny adres zdjęcia zaczynający się od http:// lub https://.'); return; }
      input.setCustomValidity('');
      applyImage(key, url);
      savedContent[`image:${key}`] = url;
      try { localStorage.setItem('kwiaciarnia-flow02-content', JSON.stringify(savedContent)); } catch { /* Preview still works without storage. */ }
    };
    input.addEventListener('change', update);
    input.addEventListener('blur', update);
  });

  sourceInputs.forEach((input) => {
    const key = input.dataset.contentSourceEdit;
    const target = key ? document.querySelector<HTMLElement>(`[data-content-source="${key}"], [data-content-source-target="${key}"]`) : null;
    if (!key || !target) return;
    const original = target instanceof HTMLAnchorElement ? target.getAttribute('href') ?? '' : target.dataset.source ?? '';
    originalSources.set(target, original);
    if (!input.value) input.value = original;
    originalSourceInputValues.set(input, input.value);
    const applySource = (value: string) => {
      const url = validImageUrl(value);
      if (!url) return false;
      if (target instanceof HTMLAnchorElement) target.href = url;
      else target.dataset.source = url;
      const galleryLabel = target.querySelector<HTMLElement>('.photo-tile__source');
      if (galleryLabel) galleryLabel.textContent = 'ŹRÓDŁO ↗';
      const imageFrame = target.matches('[data-content-source-target]') ? target : target.closest<HTMLElement>('[data-hero-slide], .offer-card__image, .studio__photo, .manifesto__image');
      imageFrame?.classList.remove('has-custom-image');
      return true;
    };
    if (typeof contentData[`source:${key}`] === 'string') {
      input.value = contentData[`source:${key}`] as string;
      if (applySource(input.value)) savedContent[`source:${key}`] = input.value;
    }
    input.addEventListener('change', () => {
      const url = validImageUrl(input.value);
      if (!url) { input.setCustomValidity('Wpisz pełny adres źródła zaczynający się od http:// lub https://.'); return; }
      input.setCustomValidity('');
      applySource(url);
      savedContent[`source:${key}`] = url;
      try { localStorage.setItem('kwiaciarnia-flow02-content', JSON.stringify(savedContent)); } catch { /* Preview still works without storage. */ }
    });
  });

  sectionInputs.forEach((input) => {
    const key = input.dataset.sectionToggle;
    const target = key ? document.querySelector<HTMLElement>(`[data-edit-section="${key}"]`) : null;
    if (!key || !target) return;
    const setVisible = (visible: boolean) => {
      input.checked = visible;
      target.classList.toggle('is-content-hidden', !visible);
      target.setAttribute('aria-hidden', String(!visible));
      target.inert = !visible;
      savedSections[key] = visible;
    };
    setVisible(typeof sectionData[key] === 'boolean' ? sectionData[key] as boolean : true);
    input.addEventListener('change', () => {
      setVisible(input.checked);
      try { localStorage.setItem('kwiaciarnia-flow02-sections', JSON.stringify(savedSections)); } catch { /* Preview still works without storage. */ }
    });
  });

  document.querySelector<HTMLButtonElement>('[data-reset-appearance]')?.addEventListener('click', () => {
    originalMarkup.forEach((markup, target) => {
      target.innerHTML = markup;
      target.classList.remove('is-content-edited');
      const galleryTile = target.closest<HTMLElement>('[data-gallery-item]');
      if (galleryTile) { galleryTile.dataset.caption = target.textContent?.trim() ?? ''; galleryTile.setAttribute('aria-label', `Powiększ zdjęcie: ${galleryTile.dataset.caption}`); }
    });
    originalGalleryImages.forEach((src, tile) => { tile.dataset.image = src; });
    originalSources.forEach((source, target) => {
      if (target instanceof HTMLAnchorElement) target.setAttribute('href', source);
      else target.dataset.source = source;
      target.querySelector<HTMLElement>('.photo-tile__source')?.replaceChildren('ŹRÓDŁO ↗');
    });
    originalImages.forEach((src, image) => {
      image.setAttribute('src', src);
      image.alt = originalImageAlts.get(image) ?? image.alt;
      image.loading = 'lazy';
      image.closest<HTMLElement>('[data-hero-slide], .offer-card__image, [data-gallery-item], .studio__photo, .manifesto__image')?.classList.remove('has-custom-image');
    });
    sourceInputs.forEach((input) => { input.value = originalSourceInputValues.get(input) ?? ''; });
    sectionInputs.forEach((input) => {
      const key = input.dataset.sectionToggle;
      const target = key ? document.querySelector<HTMLElement>(`[data-edit-section="${key}"]`) : null;
      if (!key || !target) return;
      input.checked = true;
      target.classList.remove('is-content-hidden');
      target.removeAttribute('aria-hidden');
      target.inert = false;
    });
    textInputs.forEach((input) => {
      const key = input.dataset.contentEdit;
      const target = key ? textTargets.get(key) : null;
      if (key && target) input.value = originalTextValues.get(input) ?? target.textContent?.trim() ?? '';
    });
    altInputs.forEach((input) => { input.value = originalTextValues.get(input) ?? ''; });
    imageInputs.forEach((input) => {
      const key = input.dataset.contentImageEdit;
      const image = key ? document.querySelector<HTMLImageElement>(`[data-content-image="${key}"]`) : null;
      if (image) input.value = originalImageInputValues.get(input) ?? image.getAttribute('src') ?? '';
    });
    Object.keys(savedContent).forEach((key) => delete savedContent[key]);
    Object.keys(savedSections).forEach((key) => delete savedSections[key]);
    try {
      localStorage.removeItem('kwiaciarnia-flow02-content');
      localStorage.removeItem('kwiaciarnia-flow02-sections');
    } catch { /* ignore storage restrictions */ }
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
setupContentEditor();
setupLightbox();
setupGalleryRail();
setupPointerEffects();
setupClock();
