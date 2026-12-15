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
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      close();
      toggle.focus();
    }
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
  const open = (index: number) => {
    active = index;
    render();
    if (!dialog.open) dialog.showModal();
  };
  const move = (direction: number) => {
    active = (active + direction + tiles.length) % tiles.length;
    render();
  };
  tiles.forEach((tile, index) => tile.addEventListener('click', () => open(index)));
  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => move(-1));
  dialog.querySelector('[data-lightbox-next]')?.addEventListener('click', () => move(1));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => tiles[active]?.focus());
}

function setupPointerEffects() {
  const cursor = document.querySelector<HTMLElement>('.cursor');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!finePointer) return;
  let x = -40;
  let y = -40;
  let targetX = x;
  let targetY = y;
  if (cursor) {
    window.addEventListener('pointermove', (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.classList.add('is-active');
    }, { passive: true });
    const move = () => {
      x += (targetX - x) * 0.22;
      y += (targetY - y) * 0.22;
      cursor.style.left = `${x}px`;
      cursor.style.top = `${y}px`;
      requestAnimationFrame(move);
    };
    requestAnimationFrame(move);
    document.querySelectorAll('a,button,summary').forEach((item) => {
      item.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
      item.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
    });
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('.magnetic').forEach((item) => {
    item.addEventListener('pointermove', (event) => {
      const rect = item.getBoundingClientRect();
      const dx = (event.clientX - rect.left - rect.width / 2) * 0.1;
      const dy = (event.clientY - rect.top - rect.height / 2) * 0.12;
      item.style.transform = `translate(${dx}px,${dy}px)`;
    });
    item.addEventListener('pointerleave', () => { item.style.transform = ''; });
  });
}

function setupClock() {
  const clock = document.querySelector<HTMLTimeElement>('#local-clock');
  const openStatus = document.querySelectorAll<HTMLElement>('[data-open-status], [data-hero-status]');
  const update = () => {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('pl-PL', { timeZone: 'Europe/Warsaw', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(now);
    const hour = Number(parts.find((part) => part.type === 'hour')?.value ?? 0);
    const minute = Number(parts.find((part) => part.type === 'minute')?.value ?? 0);
    const day = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Warsaw', weekday: 'short' }).format(now);
    if (clock) clock.textContent = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${parts.find((part) => part.type === 'second')?.value ?? '00'}`;
    const weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(day);
    const open = (weekday && hour >= 8 && hour < 19) || (day === 'Sat' && hour >= 8 && hour < 15);
    openStatus.forEach((node) => {
      node.textContent = node.hasAttribute('data-hero-status') && !open ? 'Zadzwoń i zapytaj' : open ? 'Otwarte teraz' : 'Teraz zamknięte';
    });
  };
  update();
  window.setInterval(update, 1000);
}

setupMenu();
setupLightbox();
setupPointerEffects();
setupClock();
