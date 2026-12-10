(() => {
  'use strict';
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const next = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(next));
      mobileNav.classList.toggle('open', next);
    });
    mobileNav.querySelectorAll('a,button').forEach(el => el.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // Repeat reveal animations on every scroll entry, in either direction.
  const reveal = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      entry.target.classList.toggle('visible', entry.isIntersecting);
    }), { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    reveal.forEach(el => observer.observe(el));
  } else {
    reveal.forEach(el => el.classList.add('visible'));
  }

  // Separate Vercel deployments. No iframe, API bridge, tokens, or Git write endpoints.
  const rawUrl = window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.orivaneUrl;
  let orivaneUrl = null;
  if (typeof rawUrl === 'string' && rawUrl.trim()) {
    try {
      const parsed = new URL(rawUrl.trim());
      if (parsed.protocol === 'https:' || (parsed.hostname === 'localhost' && parsed.protocol === 'http:')) {
        orivaneUrl = parsed.href;
      }
    } catch (e) { /* Keep link disabled on invalid URL. */ }
  }
  document.querySelectorAll('[data-orivane-link]').forEach(a => {
    if (orivaneUrl) {
      a.href = orivaneUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.removeAttribute('aria-disabled');
      a.removeAttribute('title');
    } else {
      a.removeAttribute('href');
      a.removeAttribute('target');
      a.setAttribute('aria-disabled', 'true');
      a.setAttribute('title', 'Démo en attente de mise en ligne');
      a.classList.add('is-disabled');
      a.textContent = 'Application bientôt en ligne';
    }
  });
  if (orivaneUrl) document.querySelectorAll('[data-orivane-hint]').forEach(el => el.hidden = true);

  // Contact dialog. The email is displayed and can be copied, without opening a mail app.
  const dialog = document.getElementById('contact-dialog');
  if (dialog) {
    const triggers = document.querySelectorAll('.contact-trigger');
    const closer = dialog.querySelector('.modal-close');
    const copy = dialog.querySelector('.modal-copy');
    const feedback = dialog.querySelector('.modal-feedback');
    let focusOrigin = null;
    triggers.forEach(el => el.addEventListener('click', () => {
      focusOrigin = el;
      feedback.textContent = '';
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }));
    const close = () => { if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open'); };
    closer.addEventListener('click', close);
    dialog.addEventListener('click', e => { if (e.target === dialog) close(); });
    dialog.addEventListener('close', () => { if (focusOrigin) focusOrigin.focus(); });
    copy.addEventListener('click', async () => {
      const address = 'casal.maxime@gmail.com';
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(address);
        feedback.textContent = 'Adresse copiée !';
      } catch (err) {
        // Non-secure file:// sessions may block clipboard permissions.
        feedback.textContent = 'Sélectionne l’adresse ci-dessus pour la copier.';
      }
    });
  }
})();
