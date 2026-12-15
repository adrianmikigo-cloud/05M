import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function loader() {
  const panel = document.querySelector<HTMLElement>('.page-loader');
  const bar = document.querySelector<HTMLElement>('.loader-track i');
  const number = document.querySelector<HTMLElement>('.loader-number');
  if (!panel || reduceMotion) {
    panel?.classList.add('is-done');
    return;
  }
  let current = 0;
  const progress = () => {
    current = Math.min(100, current + 4 + Math.floor(Math.random() * 12));
    if (bar) bar.style.width = `${current}%`;
    if (number) number.textContent = String(current).padStart(2, '0');
    if (current < 100) window.setTimeout(progress, 35);
    else window.setTimeout(() => panel.classList.add('is-done'), 180);
  };
  window.setTimeout(progress, 100);
}

function reveal() {
  if (reduceMotion) return;
  gsap.fromTo('.hero-line > span, .hero-line > em',
    { yPercent: 115, rotate: 1 },
    { yPercent: 0, rotate: 0, duration: 1.08, stagger: 0.105, ease: 'power4.out', delay: 0.22, clearProps: 'transform' },
  );
  gsap.fromTo('.hero__lead, .hero__actions, .hero__note',
    { opacity: 0, y: 17 },
    { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, delay: 0.64, ease: 'power2.out', clearProps: 'all' },
  );
  gsap.fromTo('.hero__photo',
    { clipPath: 'inset(12% 5% 0% 5% round 48% 48% 8px 8px)', scale: 1.06 },
    { clipPath: 'inset(0% 0% 0% 0% round 46% 46% 8px 8px)', scale: 1, duration: 1.35, delay: 0.1, ease: 'power3.inOut', clearProps: 'clipPath,transform' },
  );
  gsap.utils.toArray<HTMLElement>('.studio__photo, .step-card').forEach((element) => {
    gsap.fromTo(element, { y: 35, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'top 88%', once: true },
      clearProps: 'transform,opacity',
    });
  });
  gsap.utils.toArray<HTMLElement>('.section-heading h2, .studio h2, .faq h2, .contact h2').forEach((heading) => {
    gsap.fromTo(heading, { clipPath: 'inset(0 0 100% 0)' }, {
      clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'power3.inOut',
      scrollTrigger: { trigger: heading, start: 'top 86%', once: true },
      clearProps: 'clipPath',
    });
  });
  gsap.utils.toArray<HTMLElement>('.hero__photo-wrap, .studio__photo, .manifesto__image').forEach((image) => {
    gsap.to(image, {
      yPercent: image.matches('.hero__photo-wrap') ? -7 : -3,
      ease: 'none',
      scrollTrigger: { trigger: image, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
    });
  });
  gsap.utils.toArray<HTMLElement>('.step-card').forEach((step, index) => {
    const line = step.querySelector<HTMLElement>('.step-card__line');
    if (line) gsap.to(line, { width: '34%', duration: 0.9, delay: index * 0.12, scrollTrigger: { trigger: step, start: 'top 86%', once: true } });
  });
  gsap.utils.toArray<HTMLElement>('.offer-card').forEach((card, index) => {
    gsap.fromTo(card, { y: 36, opacity: 0, rotate: index === 1 ? 1.3 : -0.7 }, {
      y: 0, opacity: 1, rotate: 0, duration: 0.8, delay: index * 0.13, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 88%', once: true }, clearProps: 'transform,opacity',
    });
  });
  gsap.fromTo('.hero-sticker', { rotate: -28, scale: 0.72 }, { rotate: -12, scale: 1, duration: 1, delay: 0.9, ease: 'back.out(1.6)' });
}

function progress() {
  const bar = document.querySelector<HTMLElement>('.scroll-meter i');
  const set = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = `${max > 0 ? window.scrollY / max * 100 : 0}%`;
  };
  window.addEventListener('scroll', set, { passive: true });
  set();
}

function petals() {
  if (reduceMotion) return;
  const hero = document.querySelector<HTMLElement>('.hero');
  if (!hero) return;
  for (let index = 0; index < 10; index += 1) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.setAttribute('aria-hidden', 'true');
    petal.style.left = `${9 + Math.random() * 81}%`;
    petal.style.setProperty('--drift', `${Math.round(Math.random() * 120 - 60)}px`);
    petal.style.animationDelay = `${Math.random() * -22}s`;
    petal.style.animationDuration = `${13 + Math.random() * 11}s`;
    hero.append(petal);
  }
}

loader();
reveal();
progress();
petals();
