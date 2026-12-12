(() => {
  'use strict';

  /* 1. Mobile navigation drawer */
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navLinks = document.getElementById('site-nav');

  if (navToggle && navLinks) {
    const closeNav = () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const next = navToggle.getAttribute('aria-expanded') !== 'true';
      navLinks.classList.toggle('is-open', next);
      navToggle.setAttribute('aria-expanded', String(next));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  /* 2. Space photo rail scroll buttons */
  const rail = document.getElementById('space-rail');
  const prevBtn = document.querySelector('[data-rail-prev]');
  const nextBtn = document.querySelector('[data-rail-next]');

  if (rail && prevBtn && nextBtn) {
    const step = () => Math.max(320, Math.round(rail.clientWidth * 0.65));
    const motion = () =>
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

    prevBtn.addEventListener('click', () => {
      rail.scrollBy({ left: -step(), behavior: motion() });
    });

    nextBtn.addEventListener('click', () => {
      rail.scrollBy({ left: step(), behavior: motion() });
    });
  }

  /* 3. WAI-ARIA Service Category Switcher */
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));

    const activate = (targetTab, moveFocus) => {
      const panelId = targetTab.getAttribute('aria-controls');

      tabs.forEach((tab) => {
        const selected = tab === targetTab;
        tab.setAttribute('aria-selected', String(selected));
        tab.classList.toggle('is-active', selected);
        tab.tabIndex = selected ? 0 : -1;
      });

      panels.forEach((panel) => {
        const active = panel.id === panelId;
        panel.classList.toggle('is-active', active);
      });

      if (moveFocus) {
        targetTab.focus({ preventScroll: false });
      }
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab, false));

      tab.addEventListener('keydown', (e) => {
        let nextIndex = null;
        if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIndex = 0;
        else if (e.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          e.preventDefault();
          activate(tabs[nextIndex], true);
        }
      });
    });
  });

  /* 4. Native <dialog> Photo Lightbox */
  const lightbox = document.getElementById('photo-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.querySelector('[data-lightbox-close]');
  let lastTrigger = null;

  if (lightbox && lightboxImg && lightboxCaption && typeof lightbox.showModal === 'function') {
    document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        lastTrigger = trigger;
        lightboxImg.src = trigger.getAttribute('data-lightbox-src') || '';
        const cap = trigger.getAttribute('data-lightbox-caption') || '';
        lightboxImg.alt = cap;
        lightboxCaption.textContent = cap;
        lightbox.showModal();
      });
    });

    const closeLightbox = () => {
      if (lightbox.open) lightbox.close();
    };

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener('close', () => {
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    });
  }
})();
