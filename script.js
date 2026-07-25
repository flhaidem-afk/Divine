/* =========================================================
   DIVINE-ACHIEVER'S PLUMBING & TECH LTD — SCRIPT.JS
   Table of contents:
   1. Scroll Progress + Sticky Header State
   2. Mobile Navigation
   3. Scroll Reveal (IntersectionObserver)
   4. Quote Form Validation
   5. Back To Top
   6. Button Ripple Effect
   7. Footer Year
========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ============ 1. SCROLL PROGRESS + STICKY HEADER STATE ============ */
  const progressBar = document.getElementById('progressBar');
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');

  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = progress + '%';
    if (header) header.classList.toggle('is-scrolled', scrollTop > 20);
    if (backToTop) backToTop.classList.toggle('is-visible', scrollTop > 600);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ============ 2. MOBILE NAVIGATION ============ */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  function toggleMobileNav(forceClose) {
    if (!hamburger || !mobileNav) return;
    const shouldClose = forceClose === true || hamburger.classList.contains('is-open');
    hamburger.classList.toggle('is-open', !shouldClose);
    mobileNav.classList.toggle('is-open', !shouldClose);
    hamburger.setAttribute('aria-expanded', String(!shouldClose));
    document.body.style.overflow = !shouldClose ? 'hidden' : '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', () => toggleMobileNav(false));
    mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => toggleMobileNav(true)));
  }

  /* ============ 3. SCROLL REVEAL ============ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('is-visible'), (i % 4) * 90);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ============ 4. QUOTE FORM VALIDATION ============ */
  function validateField(field) {
    const wrapper = field.closest('.form-field');
    if (!wrapper) return true;
    const valid = field.checkValidity();
    wrapper.classList.toggle('has-error', !valid);
    return valid;
  }

  const quoteForm = document.getElementById('quoteForm');
  const formSuccess = document.getElementById('formSuccess');

  if (quoteForm) {
    const fields = quoteForm.querySelectorAll('input[required], select[required], textarea[required]');
    const optionalEmail = document.getElementById('email');

    fields.forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.closest('.form-field').classList.contains('has-error')) validateField(field);
      });
    });

    if (optionalEmail) {
      optionalEmail.addEventListener('blur', () => {
        const wrapper = optionalEmail.closest('.form-field');
        const valid = optionalEmail.value === '' || optionalEmail.checkValidity();
        wrapper.classList.toggle('has-error', !valid);
      });
    }

    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;
      fields.forEach(field => { if (!validateField(field)) isValid = false; });
      if (optionalEmail && optionalEmail.value !== '' && !optionalEmail.checkValidity()) {
        optionalEmail.closest('.form-field').classList.add('has-error');
        isValid = false;
      }

      if (isValid) {
        if (formSuccess) formSuccess.classList.add('is-visible');
        quoteForm.reset();
        if (formSuccess) {
          setTimeout(() => formSuccess.classList.remove('is-visible'), 7000);
          formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } else {
        if (formSuccess) formSuccess.classList.remove('is-visible');
        const firstError = quoteForm.querySelector('.form-field.has-error');
        if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  /* ============ 5. BACK TO TOP ============ */
  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ============ 6. BUTTON RIPPLE EFFECT ============ */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty('--ripple-x', `${e.clientX - rect.left}px`);
      btn.style.setProperty('--ripple-y', `${e.clientY - rect.top}px`);
      btn.classList.remove('rippling');
      void btn.offsetWidth;
      btn.classList.add('rippling');
    });
  });

  /* ============ 7. FOOTER YEAR ============ */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
