const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function startLoader() {
  const loader = document.querySelector<HTMLElement>('.preloader');
  const meter = document.querySelector<HTMLElement>('.preloader__meter i');
  const percent = document.querySelector<HTMLElement>('.preloader__percent');
  document.documentElement.classList.add('is-loaded');
  if (!loader || reducedMotion) {
    loader?.classList.add('is-done');
    return;
  }
  let value = 0;
  const tick = () => {
    value = Math.min(100, value + Math.ceil(Math.random() * 13));
    if (meter) meter.style.width = `${value}%`;
    if (percent) percent.textContent = String(value).padStart(2, '0');
    if (value < 100) window.setTimeout(tick, 43);
    else window.setTimeout(() => loader.classList.add('is-done'), 210);
  };
  window.setTimeout(tick, 90);
}

function setupReveal() {
  const targets = document.querySelectorAll<HTMLElement>('.reveal-heading, [data-reveal], [data-count]');
  if (!('IntersectionObserver' in window) || reducedMotion) {
    targets.forEach((node) => node.classList.add('is-visible'));
    document.querySelectorAll<HTMLElement>('[data-count]').forEach((node) => {
      node.textContent = node.dataset.count ?? '0';
    });
    return;
  }
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target as HTMLElement;
      element.classList.add('is-visible');
      if (element.matches('[data-count]')) animateCount(element);
      instance.unobserve(element);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -30px 0px' });
  targets.forEach((node) => observer.observe(node));
}

function animateCount(node: HTMLElement) {
  const target = Number(node.dataset.count ?? 0);
  const start = performance.now();
  const duration = 1450;
  const frame = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 4);
    const suffix = target === 100 ? '<sup>%</sup>' : '';
    node.innerHTML = `${Math.round(target * eased)}${suffix}`;
    if (progress < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

function setupMenu() {
  const button = document.querySelector<HTMLButtonElement>('.menu-toggle');
  const menu = document.querySelector<HTMLElement>('.full-menu');
  if (!button || !menu) return;
  const close = () => {
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Otwórz menu');
    menu.classList.remove('is-open');
    menu.setAttribute('inert', '');
    document.body.classList.remove('menu-open');
    window.setTimeout(() => button.focus(), 50);
  };
  button.addEventListener('click', () => {
    const opening = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(opening));
    button.setAttribute('aria-label', opening ? 'Zamknij menu' : 'Otwórz menu');
    menu.classList.toggle('is-open', opening);
    if (opening) {
      menu.removeAttribute('inert');
      document.body.classList.add('menu-open');
      window.setTimeout(() => menu.querySelector<HTMLAnchorElement>('a')?.focus(), 300);
    } else close();
  });
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') close();
  });
}

function setupLightbox() {
  const dialog = document.querySelector<HTMLDialogElement>('.lightbox');
  const items = [...document.querySelectorAll<HTMLButtonElement>('[data-gallery-item]')];
  const artHost = document.querySelector<HTMLElement>('[data-lightbox-art]');
  const caption = document.querySelector<HTMLElement>('[data-lightbox-caption]');
  const counter = document.querySelector<HTMLElement>('[data-lightbox-counter]');
  if (!dialog || !items.length || !artHost || !caption || !counter) return;
  let activeIndex = 0;
  const render = () => {
    const item = items[activeIndex];
    const art = item.querySelector<HTMLElement>('.gallery-art');
    if (!art) return;
    artHost.replaceChildren(art.cloneNode(true));
    caption.textContent = item.getAttribute('aria-label')?.replace('Otwórz ilustrację: ', '') ?? '';
    counter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  };
  const open = (index: number) => {
    activeIndex = index;
    render();
    if (!dialog.open) dialog.showModal();
    dialog.querySelector<HTMLButtonElement>('[data-lightbox-close]')?.focus();
  };
  const move = (step: number) => {
    activeIndex = (activeIndex + step + items.length) % items.length;
    render();
  };
  items.forEach((item, index) => item.addEventListener('click', () => open(index)));
  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => move(-1));
  dialog.querySelector('[data-lightbox-next]')?.addEventListener('click', () => move(1));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') move(1);
    if (event.key === 'ArrowLeft') move(-1);
  });
  dialog.addEventListener('close', () => items[activeIndex]?.focus());
}

function setupCursorAndMagnet() {
  const cursor = document.querySelector<HTMLElement>('.cursor');
  if (cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let x = -50;
    let y = -50;
    let targetX = x;
    let targetY = y;
    window.addEventListener('mousemove', (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.classList.add('is-visible');
    }, { passive: true });
    const follow = () => {
      x += (targetX - x) * 0.22;
      y += (targetY - y) * 0.22;
      cursor.style.left = `${x}px`;
      cursor.style.top = `${y}px`;
      requestAnimationFrame(follow);
    };
    requestAnimationFrame(follow);
    document.querySelectorAll('a, button').forEach((element) => {
      element.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
      element.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
    });
  }
  if (reducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('.magnetic').forEach((element) => {
    element.addEventListener('mousemove', (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.11;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.13;
      element.style.transform = `translate(${x}px, ${y}px)`;
    });
    element.addEventListener('mouseleave', () => { element.style.transform = ''; });
  });
}

function setupScrollEffects() {
  const progress = document.querySelector<HTMLElement>('.scroll-progress');
  let scheduled = false;
  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${scrollable > 0 ? window.scrollY / scrollable * 100 : 0}%`;
    const heroVisual = document.querySelector<HTMLElement>('[data-parallax]');
    if (heroVisual && !reducedMotion && window.innerWidth > 680) {
      const hero = document.querySelector<HTMLElement>('.hero');
      if (hero) {
        const bounds = hero.getBoundingClientRect();
        const ratio = Math.max(-1, Math.min(1, -bounds.top / Math.max(bounds.height, 1)));
        heroVisual.style.transform = `translateY(${ratio * 42}px)`;
      }
    }
    scheduled = false;
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

function setupClockAndHours() {
  const clock = document.querySelector<HTMLTimeElement>('#local-clock');
  const statusNodes = document.querySelectorAll<HTMLElement>('[data-open-status], [data-hero-status]');
  const update = () => {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('pl-PL', { timeZone: 'Europe/Warsaw', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(now);
    const hour = Number(parts.find((part) => part.type === 'hour')?.value ?? 0);
    const minute = Number(parts.find((part) => part.type === 'minute')?.value ?? 0);
    const day = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Warsaw', weekday: 'short' }).format(now);
    if (clock) clock.textContent = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${parts.find((part) => part.type === 'second')?.value ?? '00'}`;
    const open = (['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(day) && (hour > 8 || (hour === 8 && minute >= 0)) && hour < 19) || (day === 'Sat' && hour >= 8 && hour < 15);
    statusNodes.forEach((node) => { node.textContent = open ? 'Otwarte teraz' : 'Teraz zamknięte'; });
    const heroStatus = document.querySelector<HTMLElement>('[data-hero-status]');
    if (heroStatus) heroStatus.textContent = open ? 'Otwarte teraz' : 'Zadzwoń i zapytaj';
  };
  update();
  window.setInterval(update, 1000);
}

function makePetals() {
  const field = document.querySelector<HTMLElement>('.petal-field');
  if (!field || reducedMotion) return;
  for (let i = 0; i < 13; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.left = `${5 + Math.random() * 90}%`;
    petal.style.setProperty('--drift', `${Math.round(Math.random() * 180 - 90)}px`);
    petal.style.animationDuration = `${11 + Math.random() * 13}s`;
    petal.style.animationDelay = `${Math.random() * -24}s`;
    petal.style.transform = `scale(${0.5 + Math.random() * 0.9})`;
    field.append(petal);
  }
}

startLoader();
setupReveal();
setupMenu();
setupLightbox();
setupCursorAndMagnet();
setupScrollEffects();
setupClockAndHours();
makePetals();
