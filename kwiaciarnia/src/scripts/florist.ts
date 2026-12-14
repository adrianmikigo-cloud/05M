/* „Książęca" Kwiaciarnia — efekty: preloader, cursor, reveals, parallax,
   lightbox, magnetyczne CTA, liczniki, nagłówek, menu */

const $ = <T extends HTMLElement = HTMLElement>(sel: string): T | null =>
  document.querySelector<T>(sel);
const $$ = <T extends HTMLElement = HTMLElement>(sel: string): T[] =>
  Array.from(document.querySelectorAll<T>(sel));

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- preloader ---------- */
(() => {
  const pre = $('#pre');
  const count = $('#pre-count');
  const bar = $('#pre-bar');
  if (!pre || !count || !bar) return;
  if (reduceMotion) {
    pre.classList.add('is-done');
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    return;
  }
  let n = 0;
  const t = setInterval(() => {
    n = Math.min(100, n + Math.ceil(Math.random() * 9 + 3));
    count.textContent = String(n);
    bar.style.transform = `scaleX(${n / 100})`;
    if (n >= 100) {
      clearInterval(t);
      setTimeout(() => {
        pre.classList.add('is-done');
        document.body.classList.remove('is-loading');
        document.body.classList.add('is-ready');
      }, 300);
    }
  }, 70);
})();

/* ---------- kursor ---------- */
(() => {
  const cursor = $('#cursor');
  const dot = $('#cursor-dot');
  const ring = $('#cursor-ring');
  if (!cursor || !dot || !ring || reduceMotion) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let mx = innerWidth / 2, my = innerHeight / 2;
  let rx = mx, ry = my;
  let magnetX = 0, magnetY = 0;
  let activeMagnet: HTMLElement | null = null;

  addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  const tick = () => {
    rx += (mx - rx) * 0.17;
    ry += (my - ry) * 0.17;
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%,-50%)`;
    let tx = rx + magnetX;
    let ty = ry + magnetY;
    ring.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%,-50%) rotate(${cursor.classList.contains('is-view') ? 0 : 45}deg)`;
    if (activeMagnet && !reduceMotion) {
      const r = activeMagnet.getBoundingClientRect();
      const relX = mx - (r.left + r.width / 2);
      const relY = my - (r.top + r.height / 2);
      magnetX = relX * 0.28;
      magnetY = relY * 0.28;
      activeMagnet.style.transform = `translate3d(${magnetX * 0.6}px, ${magnetY * 0.6}px, 0)`;
    } else if (activeMagnet) {
      activeMagnet.style.transform = '';
    }
    requestAnimationFrame(tick);
  };
  tick();

  const HOVER = 'a, button, [data-magnetic], .card, .steps li, .shot';
  addEventListener('mouseover', (e) => {
    const t = e.target as HTMLElement;
    const view = t.closest?.('[data-cursor="view"]');
    cursor.classList.toggle('is-view', !!view);
    cursor.classList.toggle('is-hover', !view && !!t.closest?.(HOVER));
    const mag = t.closest?.('[data-magnetic]') as HTMLElement | null;
    if (mag !== activeMagnet) {
      if (activeMagnet) activeMagnet.style.transform = '';
      activeMagnet = mag;
      if (!mag) {
        magnetX = 0;
        magnetY = 0;
      }
    }
  });
})();

/* ---------- odsłony ---------- */
(() => {
  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      }
    },
    { threshold: 0.18, rootMargin: '0px 0px -8% 0px' }
  );
  $$('[data-k2], .sec-label, .line').forEach((el) => io.observe(el));
})();

/* ---------- liczniki ---------- */
(() => {
  const fmt = (n: number) => n.toLocaleString('pl-PL');
  const run = (el: HTMLElement) => {
    const target = Number(el.dataset.count || 0);
    if (reduceMotion) {
      el.textContent = fmt(target);
      return;
    }
    const t0 = performance.now();
    const dur = 1800;
    const step = (t: number) => {
      // clamp: pierwsza klatka rAF może mieć znacznik WCZEŚNIEJSZY niż t0
      const p = Math.min(1, Math.max(0, (t - t0) / dur));
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(target * e));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (en.isIntersecting) {
          run(en.target as HTMLElement);
          io.unobserve(en.target);
        }
      }
    },
    { threshold: 0.6 }
  );
  $$('[data-count]').forEach((el) => io.observe(el));
})();

/* ---------- parallax ---------- */
(() => {
  if (reduceMotion) return;
  const px = $$<HTMLElement>('[data-parallax]');
  if (!px.length) return;
  let ticking = false;
  const upd = () => {
    const vh = innerHeight;
    for (const el of px) {
      const r = el.getBoundingClientRect();
      const mid = r.top + r.height / 2 - vh / 2;
      const amt = parseFloat(el.dataset.parallax || '0.05');
      el.style.transform = `translate3d(0, ${(-mid * amt).toFixed(1)}px, 0)`;
    }
    ticking = false;
  };
  addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(upd);
    }
  }, { passive: true });
  upd();
})();

/* ---------- nagłówek + pasek postępu + do góry ---------- */
(() => {
  const nav = $('#nav');
  const prog = $('#progress');
  const top = $('#to-top');
  let lastY = 0;
  const upd = () => {
    const y = scrollY;
    const h = document.documentElement.scrollHeight - innerHeight;
    if (nav) {
      nav.classList.toggle('is-scrolled', y > 60);
      if (y > 320 && y > lastY + 4) nav.classList.add('is-hidden');
      else if (y < lastY - 4 || y <= 320) nav.classList.remove('is-hidden');
    }
    if (prog) prog.style.width = h > 0 ? `${(y / h) * 100}%` : '0%';
    if (top) top.classList.toggle('is-on', y > 700);
    lastY = y;
  };
  addEventListener('scroll', upd, { passive: true });
  upd();
  top?.addEventListener('click', () =>
    scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  );
})();

/* ---------- menu ---------- */
(() => {
  const burger = $('#burger');
  const menu = $('#menu');
  if (!burger || !menu) return;
  burger.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      document.body.classList.remove('menu-open');
      burger.setAttribute('aria-expanded', 'false');
    })
  );
})();

/* ---------- lightbox ---------- */
(() => {
  const lb = $('#lb');
  const lbImg = $('#lb-img');
  const lbCap = $('#lb-cap');
  const shots = $$('.shot');
  if (!lb || !lbImg || !lbCap || !shots.length) return;

  let i = 0;
  let lastFocus: HTMLElement | null = null;

  const show = (idx: number) => {
    i = (idx + shots.length) % shots.length;
    const s = shots[i];
    lbImg.src = s.dataset.full || '';
    lbImg.alt = s.querySelector('img')?.alt || '';
    lbCap.textContent = `${s.dataset.cap || ''}  ·  ${i + 1} / ${shots.length}`;
  };
  const open = (idx: number) => {
    lastFocus = document.activeElement as HTMLElement;
    show(idx);
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#lb-close')?.focus();
  };
  const close = () => {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus?.focus();
  };

  shots.forEach((s, idx) => s.addEventListener('click', () => open(idx)));
  $('#lb-close')?.addEventListener('click', close);
  $('#lb-prev')?.addEventListener('click', () => show(i - 1));
  $('#lb-next')?.addEventListener('click', () => show(i + 1));
  lb.addEventListener('click', (e) => {
    if (e.target === lb) close();
  });
  addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
})();

/* ---------- zegar ---------- */
(() => {
  const clock = $('#clock');
  if (!clock) return;
  const fmt = new Intl.DateTimeFormat('pl-PL', {
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    timeZone: 'Europe/Warsaw',
  });
  const tick = () => {
    clock.textContent = `${fmt.format(new Date())} CET`;
  };
  tick();
  setInterval(tick, 1000);
})();
