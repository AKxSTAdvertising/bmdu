(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const header = document.querySelector('.site-header');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
  updateHeader(); window.addEventListener('scroll', updateHeader, { passive: true });

  if (!reduceMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-motion');
    const selectors = ['.section-heading','.service-row','.project','.steps article','.about-band > div','.contact-section > div','.intro-strip > *'];
    const elements = document.querySelectorAll(selectors.join(','));
    elements.forEach((el, i) => { el.classList.add('reveal'); if (i % 4) el.classList.add('reveal-delay-' + (i % 4)); });
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: .12, rootMargin: '0px 0px -45px 0px' });
    elements.forEach(el => observer.observe(el));
  }

  const art = document.querySelector('.hero-art');
  if (art && !reduceMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    art.addEventListener('pointermove', event => {
      const rect = art.getBoundingClientRect(), x = (event.clientX - rect.left) / rect.width - .5, y = (event.clientY - rect.top) / rect.height - .5;
      const core = art.querySelector('.art-core');
      if (core) core.style.margin = (y * -8).toFixed(1) + 'px 0 0 ' + (x * 8).toFixed(1) + 'px';
    });
    art.addEventListener('pointerleave', () => { const core = art.querySelector('.art-core'); if (core) core.style.margin = '0'; });
  }
})();