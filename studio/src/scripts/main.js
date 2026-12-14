/* ============================================================
   Piksel & Papier — interactions
   ============================================================ */

const qs = (sel, ctx = document) => ctx.querySelector(sel);
const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const lerp = (a, b, t) => a + (b - a) * t;

/* ------------------------------------------------------------
   Preloader
   ------------------------------------------------------------ */
function initPreloader() {
  const pre = qs('#preloader');
  const countEl = qs('#pre-count');
  const barEl = qs('#pre-bar');
  if (!pre) return;

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    pre.classList.add('is-done');
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    setTimeout(() => pre.remove(), 1300);
  };

  if (reduced) {
    finish();
    return;
  }

  const duration = 1500;
  const start = performance.now();

  const tick = (now) => {
    const t = clamp((now - start) / duration, 0, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    const val = Math.round(eased * 100);
    if (countEl) countEl.textContent = String(val);
    if (barEl) barEl.style.transform = `scaleX(${eased})`;
    if (t < 1) requestAnimationFrame(tick);
    else setTimeout(finish, 260);
  };
  requestAnimationFrame(tick);
}

/* ------------------------------------------------------------
   Cursor (square) + row preview — single rAF loop
   ------------------------------------------------------------ */
function initPointerEffects() {
  if (!finePointer || reduced) return;

  const cursor = qs('#cursor');
  const dot = qs('#cursor-dot');
  const box = qs('#cursor-box');
  const preview = qs('#row-preview');
  if (!cursor || !dot || !box) return;

  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  const boxPos = { x: mouse.x, y: mouse.y };
  const prevPos = { x: mouse.x, y: mouse.y };

  window.addEventListener(
    'mousemove',
    (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
    },
    { passive: true }
  );

  const hoverables = 'a, button, .row, .svc__row, .chips li, [data-cursor]';
  document.addEventListener('mouseover', (e) => {
    cursor.classList.toggle('is-hover', !!e.target.closest(hoverables));
    cursor.classList.toggle('is-view', !!e.target.closest('[data-cursor="view"]'));
  });

  const loop = () => {
    boxPos.x = lerp(boxPos.x, mouse.x, 0.16);
    boxPos.y = lerp(boxPos.y, mouse.y, 0.16);
    box.style.transform = `translate3d(${boxPos.x}px, ${boxPos.y}px, 0) translate(-50%, -50%)`;

    if (preview && preview.dataset.on === '1') {
      prevPos.x = lerp(prevPos.x, mouse.x, 0.11);
      prevPos.y = lerp(prevPos.y, mouse.y, 0.11);
      preview.style.left = `${prevPos.x}px`;
      preview.style.top = `${prevPos.y}px`;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ------------------------------------------------------------
   Header: scrolled state, auto-hide, progress bar
   ------------------------------------------------------------ */
function initHeader() {
  const hdr = qs('#hdr');
  const progress = qs('#progress');
  if (!hdr) return;

  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    hdr.classList.toggle('is-scrolled', y > 40);

    if (!document.body.classList.contains('menu-open')) {
      if (y > lastY && y > 320) hdr.classList.add('is-hidden');
      else hdr.classList.remove('is-hidden');
    }
    lastY = y;

    if (progress) {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    }
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();
}

/* ------------------------------------------------------------
   Mobile menu
   ------------------------------------------------------------ */
function initMenu() {
  const burger = qs('#burger');
  const menu = qs('#menu');
  if (!burger || !menu) return;

  const close = () => {
    document.body.classList.remove('menu-open');
    burger.setAttribute('aria-expanded', 'false');
  };

  burger.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', String(open));
  });

  qsa('a', menu).forEach((a) => a.addEventListener('click', close));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

/* ------------------------------------------------------------
   Scroll reveals
   ------------------------------------------------------------ */
function initReveals() {
  const targets = [
    ...qsa('[data-reveal]'),
    ...qsa('.line').filter((el) => !el.closest('.hero')),
  ];
  if (!targets.length) return;

  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('in'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
  );
  targets.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------
   Count-up stats
   ------------------------------------------------------------ */
function initCounters() {
  const nums = qsa('[data-count]');
  if (!nums.length) return;

  const animate = (el) => {
    const target = Number(el.dataset.count || 0);
    if (reduced) {
      el.textContent = String(target);
      return;
    }
    const duration = 1700;
    const start = performance.now();
    const step = (now) => {
      const t = clamp((now - start) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = String(Math.round(eased * target));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    nums.forEach(animate);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  nums.forEach((n) => io.observe(n));
}

/* ------------------------------------------------------------
   Parallax (scroll) + mouse-driven fan collage
   ------------------------------------------------------------ */
function initParallax() {
  const items = qsa('[data-parallax]').map((el) => ({
    el,
    speed: parseFloat(el.dataset.parallax) || 0.08,
  }));

  const applyScroll = () => {
    const vh = innerHeight;
    items.forEach(({ el, speed }) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const center = r.top + r.height / 2;
      const t = (center - vh / 2) / (vh / 2);
      const y = -clamp(t, -1.6, 1.6) * r.height * speed;
      el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    });
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      applyScroll();
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  applyScroll();

  const floats = qsa('[data-mouse]');
  if (floats.length && finePointer && !reduced) {
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    window.addEventListener(
      'mousemove',
      (e) => {
        target.x = (e.clientX / innerWidth - 0.5) * 2;
        target.y = (e.clientY / innerHeight - 0.5) * 2;
      },
      { passive: true }
    );

    const loop = () => {
      current.x = lerp(current.x, target.x, 0.05);
      current.y = lerp(current.y, target.y, 0.05);
      floats.forEach((el) => {
        const s = parseFloat(el.dataset.mouse) || 0.03;
        const tx = -current.x * s * innerWidth;
        const ty = -current.y * s * innerWidth;
        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      });
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}

/* ------------------------------------------------------------
   Horizontal scroll-driven strip
   ------------------------------------------------------------ */
function initHScroll() {
  const section = qs('.hscroll');
  const track = qs('#hs-track');
  const counter = qs('#hs-idx');
  if (!section || !track) return;

  const isMobile = () => window.matchMedia('(max-width: 760px)').matches;

  const update = () => {
    if (isMobile() || reduced) {
      track.style.transform = '';
      return;
    }
    const rect = section.getBoundingClientRect();
    const total = section.offsetHeight - innerHeight;
    if (total <= 0) return;
    const progress = clamp(-rect.top / total, 0, 1);
    const maxX = Math.max(0, track.scrollWidth - innerWidth);
    track.style.transform = `translate3d(${(-progress * maxX).toFixed(1)}px, 0, 0)`;

    if (counter) {
      const items = track.children.length;
      const idx = clamp(Math.round(progress * (items - 1)) + 1, 1, items);
      counter.textContent = String(idx).padStart(2, '0');
    }
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

/* ------------------------------------------------------------
   Row preview (follows cursor)
   ------------------------------------------------------------ */
function initRowPreview() {
  const preview = qs('#row-preview');
  const rows = qsa('.row');
  if (!preview || !rows.length || !finePointer || reduced) return;

  rows.forEach((row) => {
    row.addEventListener('mouseenter', () => {
      const idx = String(rows.indexOf(row));
      preview.dataset.on = '1';
      preview.classList.add('is-on');
      qsa('img', preview).forEach((im) => {
        im.classList.toggle('is-active', im.dataset.idx === idx);
      });
    });
    row.addEventListener('mouseleave', () => {
      preview.dataset.on = '0';
      preview.classList.remove('is-on');
    });
  });
}

/* ------------------------------------------------------------
   Lightbox
   ------------------------------------------------------------ */
function initLightbox() {
  const lb = qs('#lb');
  const rows = qsa('.row');
  if (!lb || !rows.length) return;

  const img = qs('#lb-img', lb);
  const title = qs('#lb-title', lb);
  const meta = qs('#lb-meta', lb);
  const btnClose = qs('#lb-close', lb);
  const btnPrev = qs('#lb-prev', lb);
  const btnNext = qs('#lb-next', lb);

  let index = 0;
  let lastFocus = null;

  const show = (i) => {
    index = ((i % rows.length) + rows.length) % rows.length;
    const row = rows[index];
    img.src = row.dataset.full || '';
    img.alt = row.dataset.title || '';
    title.textContent = row.dataset.title || '';
    meta.textContent = row.dataset.meta || '';
  };

  const open = (row) => {
    show(rows.indexOf(row));
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lastFocus = document.activeElement;
    btnClose.focus({ preventScroll: true });
  };

  const close = () => {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };

  rows.forEach((row) => {
    row.addEventListener('click', () => open(row));
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(row);
      }
    });
  });

  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', () => show(index - 1));
  btnNext.addEventListener('click', () => show(index + 1));
  lb.addEventListener('click', (e) => {
    if (e.target === lb) close();
  });

  window.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
}

/* ------------------------------------------------------------
   Services accordion
   ------------------------------------------------------------ */
function initServices() {
  const items = qsa('.svc__item');
  if (!items.length) return;

  const setPanel = (item, open) => {
    const row = qs('.svc__row', item);
    const panel = qs('.svc__panel', item);
    const inner = qs('.svc__panel-inner', panel);
    item.classList.toggle('is-open', open);
    row.setAttribute('aria-expanded', String(open));
    panel.style.maxHeight = open ? `${inner.scrollHeight + 40}px` : '0px';
  };

  items.forEach((item) => {
    const row = qs('.svc__row', item);
    const toggle = () => {
      const willOpen = !item.classList.contains('is-open');
      items.forEach((other) => setPanel(other, false));
      setPanel(item, willOpen);
    };
    row.addEventListener('click', toggle);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });

  setPanel(items[0], true);

  window.addEventListener('resize', () => {
    items.forEach((item) => {
      if (item.classList.contains('is-open')) setPanel(item, true);
    });
  });
}

/* ------------------------------------------------------------
   Magnetic elements
   ------------------------------------------------------------ */
function initMagnetic() {
  if (!finePointer || reduced) return;

  qsa('[data-magnetic]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transition = 'transform .18s ease-out';
      el.style.transform = `translate(${(dx * 0.28).toFixed(1)}px, ${(dy * 0.32).toFixed(1)}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transition = 'transform .65s cubic-bezier(.22,1,.36,1)';
      el.style.transform = '';
    });
  });
}

/* ------------------------------------------------------------
   Clock + back to top
   ------------------------------------------------------------ */
function initClock() {
  const clock = qs('#clock');
  if (!clock) return;
  const fmt = new Intl.DateTimeFormat('pl-PL', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'Europe/Berlin',
  });
  const tick = () => {
    clock.textContent = `${fmt.format(new Date())} CET`;
  };
  tick();
  setInterval(tick, 1000);

  const toTop = qs('#to-top');
  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  }
}

/* ------------------------------------------------------------
   Boot
   ------------------------------------------------------------ */
function boot() {
  initPreloader();
  initHeader();
  initMenu();
  initReveals();
  initCounters();
  initParallax();
  initHScroll();
  initRowPreview();
  initLightbox();
  initServices();
  initMagnetic();
  initClock();
  initPointerEffects();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
