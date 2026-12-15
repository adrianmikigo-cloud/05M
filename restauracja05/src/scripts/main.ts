const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setupNavigation() {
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
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { close(); toggle.focus(); }
  });
}

function setupRevealAndProgress() {
  const reveals = [...document.querySelectorAll<HTMLElement>('.reveal')];
  if (reduceMotion || !('IntersectionObserver' in window)) reveals.forEach((item) => item.classList.add('is-visible'));
  else {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); currentObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    reveals.forEach((item) => observer.observe(item));
  }
  const progress = document.querySelector<HTMLElement>('[data-scroll-progress]');
  const header = document.querySelector<HTMLElement>('.header');
  let scheduled = false;
  const update = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 36);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    }
    scheduled = false;
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

function setupHeroRotator() {
  const slides = [...document.querySelectorAll<HTMLImageElement>('[data-hero-image]')];
  const credit = document.querySelector<HTMLAnchorElement>('[data-hero-credit]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-hero-toggle]');
  if (slides.length < 2 || !credit || !toggle || reduceMotion) return;
  toggle.hidden = false;
  let active = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
  let paused = false;
  let timer: number | undefined;
  const show = (index: number) => {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const selected = i === active;
      slide.classList.toggle('is-active', selected);
      slide.setAttribute('aria-hidden', String(!selected));
      slide.alt = selected ? slide.dataset.alt ?? slide.alt : '';
    });
    const slide = slides[active];
    credit.href = slide.dataset.credit ?? '#';
    credit.textContent = `${slide.dataset.creditCaption ?? 'Zdjęcie · Pexels'} ↗`;
  };
  const stop = () => { if (timer !== undefined) window.clearInterval(timer); timer = undefined; };
  const start = () => { if (timer === undefined && !paused) timer = window.setInterval(() => show(active + 1), 7200); };
  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.setAttribute('aria-label', paused ? 'Wznów automatyczną zmianę zdjęć' : 'Zatrzymaj automatyczną zmianę zdjęć');
    toggle.querySelector('span')!.textContent = paused ? '▶' : 'Ⅱ';
    toggle.querySelector('b')!.textContent = paused ? 'WZNÓW' : 'PAUZA';
    if (paused) stop(); else start();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
  show(active);
  start();
}

function setupDishTilt() {
  if (reduceMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-dish-popover]').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.setProperty('--tilt-x', `${(x * 5).toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${(-y * 5).toFixed(2)}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
    });
  });
}

function setupDishPopovers() {
  const cards = [...document.querySelectorAll<HTMLButtonElement>('[data-dish-popover]')];
  const hoverAvailable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!cards.length) return;
  const closeCard = (card: HTMLButtonElement, blur = false) => {
    card.dataset.pinned = 'false';
    card.classList.remove('is-open');
    card.setAttribute('aria-expanded', 'false');
    card.querySelector<HTMLElement>('[data-popover]')?.setAttribute('aria-hidden', 'true');
    if (blur && document.activeElement === card) card.blur();
  };
  const openCard = (card: HTMLButtonElement) => {
    cards.forEach((other) => { if (other !== card) closeCard(other); });
    card.classList.add('is-open');
    card.setAttribute('aria-expanded', 'true');
    card.querySelector<HTMLElement>('[data-popover]')?.setAttribute('aria-hidden', 'false');
  };
  cards.forEach((card) => {
    card.dataset.pinned = 'false';
    card.addEventListener('pointerenter', () => { if (hoverAvailable) openCard(card); });
    card.addEventListener('pointerleave', () => {
      if (card.dataset.pinned !== 'true' && document.activeElement !== card) closeCard(card);
    });
    card.addEventListener('focus', () => openCard(card));
    card.addEventListener('blur', () => {
      if (card.dataset.pinned !== 'true' && !card.matches(':hover')) closeCard(card);
    });
    card.addEventListener('click', () => {
      const pinned = card.dataset.pinned === 'true';
      if (pinned) { closeCard(card, true); return; }
      openCard(card);
      card.dataset.pinned = 'true';
    });
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') { closeCard(card, true); }
    });
  });
}

setupNavigation();
setupHeroRotator();
setupRevealAndProgress();
setupDishTilt();
setupDishPopovers();
