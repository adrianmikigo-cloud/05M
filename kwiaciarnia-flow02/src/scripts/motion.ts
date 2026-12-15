import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function loader() {
  const panel = document.querySelector<HTMLElement>('.page-loader');
  const bar = document.querySelector<HTMLElement>('.loader-track i');
  const number = document.querySelector<HTMLElement>('.loader-number');
  if (!panel || reduceMotion) { panel?.classList.add('is-done'); return; }
  let value = 0;
  const tick = () => {
    value = Math.min(100, value + 5 + Math.floor(Math.random() * 13));
    if (bar) bar.style.width = `${value}%`;
    if (number) number.textContent = String(value).padStart(2, '0');
    if (value < 100) window.setTimeout(tick, 34);
    else window.setTimeout(() => panel.classList.add('is-done'), 170);
  };
  window.setTimeout(tick, 90);
}

function setupHeroSlider() {
  const slider = document.querySelector<HTMLElement>('[data-hero-slider]');
  const slides = [...document.querySelectorAll<HTMLElement>('[data-hero-slide]')];
  const dots = [...document.querySelectorAll<HTMLButtonElement>('[data-slide-to]')];
  const progress = document.querySelector<HTMLElement>('[data-slide-progress]');
  const current = document.querySelector<HTMLElement>('[data-slide-current]');
  if (!slider || slides.length < 2 || !progress) return;
  let index = 0;
  let timer: gsap.core.Tween | undefined;
  const duration = 7.2;
  const setProgress = () => {
    gsap.killTweensOf(progress);
    gsap.set(progress, { scaleX: 0, transformOrigin: 'left center' });
    if (!reduceMotion) timer = gsap.to(progress, { scaleX: 1, duration, ease: 'none', onComplete: () => show(index + 1) });
  };
  const show = (nextIndex: number, animate = true) => {
    const next = (nextIndex + slides.length) % slides.length;
    if (next === index && slides[index]?.classList.contains('is-active')) { setProgress(); return; }
    const previous = slides[index];
    const incoming = slides[next];
    index = next;
    incoming.classList.add('is-active');
    incoming.setAttribute('aria-hidden', 'false');
    dots.forEach((dot, dotIndex) => dot.setAttribute('aria-pressed', String(dotIndex === index)));
    if (current) current.textContent = String(index + 1).padStart(2, '0');
    gsap.set(incoming, { visibility: 'visible' });
    if (animate && !reduceMotion) {
      gsap.fromTo(incoming, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.82, ease: 'power2.out' });
      gsap.fromTo(incoming.querySelector('img'), { scale: 1.07 }, { scale: 1.035, duration: 1.5, ease: 'power2.out', clearProps: 'transform' });
      gsap.to(previous, { autoAlpha: 0, duration: 0.82, ease: 'power2.out', onComplete: () => { previous.classList.remove('is-active'); previous.setAttribute('aria-hidden', 'true'); } });
    } else {
      previous.classList.remove('is-active');
      previous.setAttribute('aria-hidden', 'true');
      gsap.set(incoming, { autoAlpha: 1 });
    }
    setProgress();
  };
  document.querySelector('[data-slide-prev]')?.addEventListener('click', () => show(index - 1));
  document.querySelector('[data-slide-next]')?.addEventListener('click', () => show(index + 1));
  dots.forEach((dot) => dot.addEventListener('click', () => show(Number(dot.dataset.slideTo))));
  slider.addEventListener('mouseenter', () => timer?.pause());
  slider.addEventListener('mouseleave', () => timer?.resume());
  slider.addEventListener('focusin', () => timer?.pause());
  slider.addEventListener('focusout', (event) => { if (!slider.contains(event.relatedTarget as Node | null)) timer?.resume(); });
  document.addEventListener('visibilitychange', () => document.hidden ? timer?.pause() : timer?.resume());
  setProgress();
}

function reveal() {
  if (reduceMotion) return;
  gsap.fromTo('.hero-line > span, .hero-line > em', { yPercent: 115, rotate: 1 }, {
    yPercent: 0, rotate: 0, duration: 1.08, stagger: 0.105, ease: 'power4.out', delay: 0.18, clearProps: 'transform',
  });
  gsap.fromTo('.hero__lead, .hero__actions, .hero__note', { opacity: 0, y: 17 }, {
    opacity: 1, y: 0, duration: 0.7, stagger: 0.12, delay: 0.6, ease: 'power2.out', clearProps: 'all',
  });
  gsap.utils.toArray<HTMLElement>('.studio__photo, .step-card').forEach((element) => {
    gsap.fromTo(element, { y: 28, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'top 88%', once: true }, clearProps: 'transform,opacity',
    });
  });
  gsap.utils.toArray<HTMLElement>('.section-heading h2, .studio h2, .faq h2, .contact h2').forEach((heading) => {
    gsap.fromTo(heading, { clipPath: 'inset(0 0 100% 0)' }, {
      clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'power3.inOut',
      scrollTrigger: { trigger: heading, start: 'top 86%', once: true }, clearProps: 'clipPath',
    });
  });
  gsap.utils.toArray<HTMLElement>('.hero__photo-wrap, .studio__photo, .manifesto__image').forEach((image) => {
    gsap.to(image, { yPercent: image.matches('.hero__photo-wrap') ? -5 : -2, ease: 'none', scrollTrigger: { trigger: image, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
  });
  gsap.utils.toArray<HTMLElement>('.offer-card').forEach((card, index) => {
    gsap.fromTo(card, { y: 35, opacity: 0, rotate: index === 1 ? 1 : -0.6 }, {
      y: 0, opacity: 1, rotate: 0, duration: 0.8, delay: index * 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 88%', once: true }, clearProps: 'transform,opacity',
    });
  });
}

function addPetals() {
  if (reduceMotion) return;
  const hero = document.querySelector<HTMLElement>('.hero');
  if (!hero) return;
  for (let i = 0; i < 9; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.setAttribute('aria-hidden', 'true');
    petal.style.left = `${10 + Math.random() * 80}%`;
    petal.style.setProperty('--drift', `${Math.round(Math.random() * 100 - 50)}px`);
    petal.style.animationDelay = `${Math.random() * -22}s`;
    petal.style.animationDuration = `${13 + Math.random() * 11}s`;
    hero.append(petal);
  }
}

loader();
setupHeroSlider();
reveal();
addPetals();
