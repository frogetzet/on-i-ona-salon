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

  /* 3. Reusable WAI-ARIA tablist binder (scoped to direct tablist/panels) */
  const bindTabGroup = (tablist, panels) => {
    const tabs = Array.from(tablist.querySelectorAll(':scope > [role="tab"]'));
    if (!tabs.length) return () => {};

    const activate = (targetTab, moveFocus) => {
      const panelId = targetTab.getAttribute('aria-controls');

      tabs.forEach((tab) => {
        const selected = tab === targetTab;
        tab.setAttribute('aria-selected', String(selected));
        tab.classList.toggle('is-active', selected);
        tab.tabIndex = selected ? 0 : -1;
      });

      panels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.id === panelId);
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

    return (branchKey) => {
      const target = tabs.find((t) => t.dataset.branch === branchKey);
      if (target) activate(target, false);
    };
  };

  /* Bind top-level 3-branch switcher */
  let selectBranchByKey = () => {};
  const branchSwitcher = document.querySelector('[data-branch-tabs]');
  if (branchSwitcher) {
    const branchTablist = branchSwitcher.querySelector('.branch-tabs');
    const branchPanels = Array.from(branchSwitcher.querySelectorAll('.branch-panel'));
    if (branchTablist) {
      selectBranchByKey = bindTabGroup(branchTablist, branchPanels);
    }
  }

  /* Bind nested service category tabs inside each branch panel */
  document.querySelectorAll('[data-tabs]').forEach((branchPanel) => {
    const catTablist = branchPanel.querySelector('.service-tabs');
    const catPanels = Array.from(branchPanel.querySelectorAll(':scope > .service-panel'));
    if (catTablist && catPanels.length) {
      bindTabGroup(catTablist, catPanels);
    }
  });

  /* Branch card "Прайс филиала" quick jump buttons */
  document.querySelectorAll('[data-select-branch]').forEach((link) => {
    link.addEventListener('click', () => {
      const key = link.getAttribute('data-select-branch');
      if (key) selectBranchByKey(key);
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
