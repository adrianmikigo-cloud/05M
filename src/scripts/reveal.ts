const reduceMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const reveals = [...document.querySelectorAll<HTMLElement>('.reveal')];

if (reduceMotion() || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -8% 0px' },
  );
  reveals.forEach((el) => revealObserver.observe(el));
}

/* --- animowane liczniki --- */

const counters = [...document.querySelectorAll<HTMLElement>('[data-count]')];

const animateCounter = (el: HTMLElement) => {
  const target = Number(el.dataset.count ?? 0);
  const duration = 1400;
  const start = performance.now();
  el.textContent = '0';
  const step = (now: number) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased).toLocaleString('pl-PL');
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

if (!counters.length) {
  // brak licników — nic do robienia
} else if (reduceMotion() || !('IntersectionObserver' in window)) {
  counters.forEach((el) => {
    el.textContent = Number(el.dataset.count ?? 0).toLocaleString('pl-PL');
  });
} else {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target as HTMLElement);
        counterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => counterObserver.observe(el));
}
