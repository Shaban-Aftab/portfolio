// Portfolio interactivity: mobile menu, typing line, reveal-on-scroll,
// project detail toggles, copy-email button and contact form validation.

// Tells the CSS that JavaScript is running — the reveal styles only hide
// content when this class is present, so the page still works without JS.
document.documentElement.classList.add('js');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- mobile menu ----------
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
      navToggle.focus();
    }
  });
}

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

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameInput = document.getElementById('cf-name');
    const emailInput = document.getElementById('cf-email');
    const messageInput = document.getElementById('cf-message');
    const nameError = document.getElementById('cf-name-error');
    const emailError = document.getElementById('cf-email-error');
    const messageError = document.getElementById('cf-message-error');

    let valid = true;

    const check = (input, errorSpan, problem) => {
      if (problem) {
        errorSpan.textContent = problem;
        input.classList.add('invalid');
        valid = false;
      } else {
        errorSpan.textContent = '';
        input.classList.remove('invalid');
      }
    };

    check(nameInput, nameError,
      nameInput.value.trim().length >= 2 ? '' : 'Please tell me your name.');

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    check(emailInput, emailError,
      emailPattern.test(emailInput.value.trim()) ? '' : 'That email address doesn\'t look right yet.');

    check(messageInput, messageError,
      messageInput.value.trim().length >= 10 ? '' : 'Give me a few more words (10+ characters).');

    if (!valid) {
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
