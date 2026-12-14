import type { EventItem } from '../data/events';

const hero = document.querySelector<HTMLElement>('[data-hero]');
const canvas = document.querySelector<HTMLCanvasElement>('[data-hero-canvas]');
const spot = document.querySelector<HTMLElement>('[data-hero-spot]');
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* --- światło pod kursorem --- */

if (hero && spot && !reduceMotion()) {
  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    spot.style.setProperty('--mx', `${x.toFixed(1)}%`);
    spot.style.setProperty('--my', `${y.toFixed(1)}%`);
    spot.classList.add('is-on');
  });
  hero.addEventListener('pointerleave', () => spot.classList.remove('is-on'));
}

/* --- particle canvas --- */

if (canvas && hero) {
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const reduce = reduceMotion();
    const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

    let width = 0;
    let height = 0;
    let particles: { x: number; y: number; vx: number; vy: number; r: number; a: number }[] = [];
    let frame = 0;
    let running = false;
    let visible = true;

    const seed = () => {
      const count = Math.round(clamp((width * height) / 19000, 26, 72));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.5 + 0.6,
        a: Math.random() * 0.45 + 0.15,
      }));
    };

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const render = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const linkDistance = 110;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 242, 224, ${p.a})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDistance) {
            const alpha = (1 - dist / linkDistance) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(255, 236, 212, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      if (animate && running) {
        frame = requestAnimationFrame(() => render(true));
      }
    };

    const start = () => {
      if (reduce || running) return;
      running = true;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => render(true));
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const sync = () => {
      if (reduce) return;
      if (visible && !document.hidden) start();
      else stop();
    };

    resize();

    if (reduce) {
      render(false);
    } else {
      running = true;
      render(true);
      const observer = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
          sync();
        },
        { threshold: 0 },
      );
      observer.observe(hero);
      document.addEventListener('visibilitychange', sync);
      window.addEventListener('resize', () => {
        cancelAnimationFrame(frame);
        resize();
        frame = requestAnimationFrame(() => render(true));
      });
    }
  }
}

/* --- odliczanie do następnego wydarzenia --- */

const rawEvents = (window as unknown as { __EVENTS__?: EventItem[] }).__EVENTS__ ?? [];
const events: EventItem[] = Array.isArray(rawEvents) ? rawEvents : [];

const pad = (value: number) => String(value).padStart(2, '0');

const findNext = () => {
  const now = Date.now();
  return events
    .map((event) => ({
      event,
      start: Date.parse(`${event.date}T${event.time || '00:00'}:00`),
    }))
    .filter((item) => Number.isFinite(item.start) && item.start > now)
    .sort((a, b) => a.start - b.start)[0] ?? null;
};

const cd = {
  days: document.querySelector<HTMLElement>('[data-cd="days"]'),
  hours: document.querySelector<HTMLElement>('[data-cd="hours"]'),
  minutes: document.querySelector<HTMLElement>('[data-cd="minutes"]'),
  seconds: document.querySelector<HTMLElement>('[data-cd="seconds"]'),
};

const setCell = (el: HTMLElement | null | undefined, value: number) => {
  if (!el) return;
  const next = pad(value);
  if (el.textContent !== next) {
    el.textContent = next;
    el.classList.remove('is-tick');
    void el.offsetWidth;
    el.classList.add('is-tick');
  }
};

if (cd.days && cd.hours && cd.minutes && cd.seconds) {
  let timer = 0;

  const tick = () => {
    const next = findNext();
    if (!next) {
      setCell(cd.days, 0);
      setCell(cd.hours, 0);
      setCell(cd.minutes, 0);
      setCell(cd.seconds, 0);
      return;
    }
    let diff = next.start - Date.now();
    if (diff <= 0) diff = 0;
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    setCell(cd.days, days);
    setCell(cd.hours, hours);
    setCell(cd.minutes, minutes);
    setCell(cd.seconds, seconds);
    timer = window.setTimeout(tick, 1000);
  };

  tick();
}
