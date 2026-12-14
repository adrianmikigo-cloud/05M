// Mikroanimacje strony wizytówkowej kwiaciarni.
// Respektujemy prefers-reduced-motion: wtedy nic nie ruszamy.
(function init() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  /* 1. Odsłony elementów przy wejściu w widok */
  const revealables = document.querySelectorAll<HTMLElement>('.kr-reveal');
  if (revealables.length && !('IntersectionObserver' in window)) {
    revealables.forEach((el) => el.classList.add('is-in'));
  }
  if (revealables.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
    );
    revealables.forEach((el) => io.observe(el));
  }

  /* 2. Lekkie podążanie zdjęcia w hero za scrollowaniem */
  const heroMedia = document.querySelector<HTMLElement>('.kr-hero__media');
  const heroImg = heroMedia?.querySelector('img') ?? null;
  if (heroImg) {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight * 1.1);
        heroImg.style.transform = `translate3d(0, ${(y * 0.05).toFixed(2)}px, 0) scale(1.03)`;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 3. Delikatne pochylenie kadru pod kursorem */
  if (heroMedia) {
    const MAX = 1.6;
    heroMedia.style.setProperty('--kr-tilt', '-1.2deg');
    heroMedia.addEventListener('pointermove', (event) => {
      const rect = heroMedia.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      heroMedia.style.setProperty('--kr-tilt', `${(-1.2 + px * MAX * 2).toFixed(2)}deg`);
      heroMedia.style.setProperty('--kr-lift', `${(py * 6).toFixed(1)}px`);
    });
    heroMedia.addEventListener('pointerleave', () => {
      heroMedia.style.setProperty('--kr-tilt', '-1.2deg');
      heroMedia.style.setProperty('--kr-lift', '0px');
    });
  }
})();
