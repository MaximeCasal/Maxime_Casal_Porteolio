(() => {
  'use strict';

  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Ouvrir le menu' : 'Fermer le menu');
      mobileNav.classList.toggle('open', !isOpen);
    });

    mobileNav.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
      });
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('visible', entry.isIntersecting));
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  const configuredUrl = window.PORTFOLIO_CONFIG?.orivaneUrl;
  if (typeof configuredUrl === 'string' && configuredUrl.trim()) {
    try {
      const url = new URL(configuredUrl.trim());
      if (url.protocol === 'https:') {
        document.querySelectorAll('[data-orivane-link]').forEach((link) => {
          link.href = url.href;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        });
      }
    } catch (_) {
      // The explicit HTML link remains available if the optional configuration is invalid.
    }
  }

  const dialog = document.getElementById('contact-dialog');
  if (dialog) {
    const triggers = document.querySelectorAll('.contact-trigger');
    const closeButton = dialog.querySelector('.modal-close');
    let focusOrigin = null;

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        focusOrigin = trigger;
        dialog.showModal();
      });
    });

    closeButton?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => focusOrigin?.focus());
  }
})();
