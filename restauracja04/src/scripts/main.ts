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
setupRevealAndProgress();
setupDishPopovers();
