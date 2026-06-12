/* ============================================
   Mobile navigation toggle
   ============================================ */
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu after choosing a link (mobile)
  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (primaryNav.classList.contains('is-open')) {
        primaryNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

/* ============================================
   Scroll-reveal animations
   ============================================ */
const revealTargets = document.querySelectorAll(
  '.card, .philosophy-copy, .stat-list, .about-inner, .cta-inner, .hero-copy'
);

revealTargets.forEach((el) => el.classList.add('reveal'));

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach((el) => observer.observe(el));
} else {
  // No IntersectionObserver support, or motion reduced: show everything
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}

/* ============================================
   Signup form (front-end only demo)
   ============================================ */
const signupForm = document.getElementById('signupForm');
const formStatus = document.getElementById('formStatus');
const emailInput = document.getElementById('email');

if (signupForm && formStatus && emailInput) {
  signupForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      formStatus.textContent = 'Enter a valid email address to continue.';
      formStatus.className = 'form-status error';
      emailInput.focus();
      return;
    }

    formStatus.textContent = `You're on the list — check ${email} for a confirmation link.`;
    formStatus.className = 'form-status success';
    signupForm.reset();
  });
}
