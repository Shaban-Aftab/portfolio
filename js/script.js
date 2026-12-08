// Portfolio interactivity: mobile menu, smooth in-page scrolling, typing
// line, reveal-on-scroll, project filter, lightbox preview, project detail
// toggles, copy-email button and live contact form validation.

// Tells the CSS that JavaScript is running — the reveal styles only hide
// content when this class is present, so the page still works without JS.
document.documentElement.classList.add('js');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- mobile menu ----------
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');

function toggleMenu() {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  return open;
}

function closeMenu() {
  nav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open menu');
}

if (navToggle && nav) {
  navToggle.addEventListener('click', toggleMenu);

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      navToggle.focus();
    }
  });
}

// ---------- smooth scrolling for in-page links ----------
// Every link that points at a section of this page glides there
// instead of jumping, unless the visitor asked for less motion.
const inPageLinks = document.querySelectorAll('a[href^="#"]');

inPageLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href').slice(1);
    const target = targetId === '' ? null : document.getElementById(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();

    if (prefersReducedMotion) {
      target.scrollIntoView();
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }

    history.replaceState(null, '', '#' + targetId);
    target.focus({ preventScroll: true });

    if (nav && nav.classList.contains('open')) {
      closeMenu();
    }
  });
});

// ---------- typing line in the hero ----------
const roles = [
  'C# console applications.',
  'web pages that behave.',
  'small tools with real rules.'
];
const typed = document.getElementById('typed');

if (typed) {
  if (prefersReducedMotion) {
    typed.textContent = roles[0];
  } else {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const current = roles[roleIndex];

      if (!deleting) {
        charIndex = charIndex + 1;
        typed.textContent = current.slice(0, charIndex);

        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1700);
          return;
        }
        setTimeout(tick, 60);
        return;
      }

      charIndex = charIndex - 1;
      typed.textContent = current.slice(0, charIndex);

      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 30);
    };

    tick();
  }
}

// ---------- reveal on scroll ----------
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('visible'));
}

// ---------- project detail toggles ----------
document.querySelectorAll('.card-more').forEach((button) => {
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const willOpen = panel.hasAttribute('hidden');

    if (willOpen) {
      panel.removeAttribute('hidden');
    } else {
      panel.setAttribute('hidden', '');
    }

    button.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    button.textContent = willOpen ? 'Hide details' : 'More about this project';
  });
});

// ---------- project filter ----------
const filterChips = document.querySelectorAll('.filter-chip');
const projectCards = document.querySelectorAll('.card[data-category]');

function filterProjects(category) {
  projectCards.forEach((card) => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
  });

  filterChips.forEach((chip) => {
    const active = chip.dataset.filter === category;
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => filterProjects(chip.dataset.filter));
});

// ---------- lightbox for project images ----------
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');
let lastFocusedTrigger = null;

function openLightbox(trigger) {
  const innerImage = trigger.querySelector('img');
  lastFocusedTrigger = trigger;
  lightboxImg.src = trigger.dataset.full;
  lightboxImg.alt = innerImage ? innerImage.alt : '';
  lightboxCaption.textContent = trigger.dataset.caption;
  lightbox.hidden = false;
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  if (lastFocusedTrigger) {
    lastFocusedTrigger.focus();
  }
}

document.querySelectorAll('.shot-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => openLightbox(trigger));
});

if (lightbox) {
  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !lightbox.hidden) {
      closeLightbox();
    }
  });
}

// ---------- copy email button ----------
const EMAIL = 'shabanaftab01@gmail.com';
const copyButton = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');

if (copyButton && copyStatus) {
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyStatus.textContent = 'Email copied to the clipboard.';
    } catch (error) {
      copyStatus.textContent = 'Clipboard blocked - the address is: ' + EMAIL;
    }
    setTimeout(() => {
      copyStatus.textContent = '';
    }, 3000);
  });
}

// ---------- contact form validation ----------
const form = document.getElementById('contact-form');

const nameProblem = (value) =>
  value.trim().length >= 2 ? '' : 'Please tell me your name.';

const emailProblem = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'That email address doesn\'t look right yet.';

const messageProblem = (value) =>
  value.trim().length >= 10 ? '' : 'Give me a few more words (10+ characters).';

const formFields = [
  { id: 'cf-name', problem: nameProblem },
  { id: 'cf-email', problem: emailProblem },
  { id: 'cf-message', problem: messageProblem }
];

// Writes the result of one check into the field's error span
// and returns whether the field is okay.
function validateField(input) {
  const rule = formFields.find((field) => field.id === input.id);
  const errorSpan = document.getElementById(input.getAttribute('aria-describedby'));
  const problem = rule.problem(input.value);

  errorSpan.textContent = problem;
  input.classList.toggle('invalid', problem !== '');
  return problem === '';
}

if (form) {
  const inputs = formFields.map((field) => document.getElementById(field.id));

  // real-time feedback: report as soon as a field is left,
  // then clear the moment the visitor fixes it
  inputs.forEach((input) => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('invalid')) {
        validateField(input);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const results = inputs.map((input) => validateField(input));

    if (!results.every(Boolean)) {
      const firstInvalid = inputs.find((input) => input.classList.contains('invalid'));
      firstInvalid.focus();
      return;
    }

    form.hidden = true;
    const success = document.getElementById('form-success');
    success.hidden = false;
    success.focus();
  });
}

// ---------- footer year ----------
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
