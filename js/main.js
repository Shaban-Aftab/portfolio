/* Muhammad Shaban Aftab — portfolio interactions
   Small and dependency-free: header state, mobile nav, active section link,
   copy-email, current year. */
(() => {
  'use strict';

  /* Current year in the footer ------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Header: transparent over the hero, solid paper once past it ---------- */
  const header = document.getElementById('site-header');
  const hero = document.querySelector('.hero');
  if (header) {
    let ticking = false;
    const syncHeader = () => {
      const pastHero = hero
        ? hero.getBoundingClientRect().bottom <= header.offsetHeight
        : window.scrollY > 8;
      header.classList.toggle('is-scrolled', pastHero);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(syncHeader);
    }, { passive: true });
    window.addEventListener('resize', syncHeader, { passive: true });
    syncHeader();
  }

  /* Mobile navigation ---------------------------------------------------- */
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('primary-nav');

  if (navToggle && nav) {
    const setNav = (open) => {
      navToggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };
    const isOpen = () => navToggle.getAttribute('aria-expanded') === 'true';

    navToggle.addEventListener('click', () => setNav(!isOpen()));

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setNav(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) {
        setNav(false);
        navToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (!isOpen()) return;
      if (!nav.contains(event.target) && !navToggle.contains(event.target)) setNav(false);
    });

    const desktop = window.matchMedia('(min-width: 901px)');
    const closeOnDesktop = (event) => { if (event.matches) setNav(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', closeOnDesktop);
    else if (desktop.addListener) desktop.addListener(closeOnDesktop);
  }

  /* Active section link -------------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll('.primary-nav ul a[href^="#"]'));
  const sectionIds = navLinks.map((link) => link.getAttribute('href').slice(1));
  const tracked = ['top', ...sectionIds]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && tracked.length) {
    const crossing = new Map();

    const setActive = (id) => {
      navLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${id}`) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    };

    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => crossing.set(entry.target.id, entry.isIntersecting));
      let current = null;
      tracked.forEach((section) => {
        if (!current && crossing.get(section.id)) current = section.id;
      });
      setActive(current === 'top' ? null : current);
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

    tracked.forEach((section) => activeObserver.observe(section));
  }

  /* Copy email address --------------------------------------------------- */
  const copyBtn = document.getElementById('copy-email');
  const copyStatus = document.getElementById('copy-status');

  if (copyBtn && copyStatus) {
    let resetTimer;

    const announce = (message) => {
      window.clearTimeout(resetTimer);
      copyStatus.textContent = message;
      resetTimer = window.setTimeout(() => { copyStatus.textContent = ''; }, 3200);
    };

    const fallbackCopy = (text) => {
      const field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.top = '0';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (error) { ok = false; }
      document.body.removeChild(field);
      return ok;
    };

    copyBtn.addEventListener('click', async () => {
      const text = copyBtn.dataset.copy || '';
      let ok = false;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          ok = true;
        }
      } catch (error) {
        ok = false;
      }

      if (!ok) {
        ok = fallbackCopy(text);
        copyBtn.focus({ preventScroll: true });
      }

      announce(ok ? 'Copied to clipboard.' : `Copy was blocked. The address is ${text}`);
    });
  }
})();
