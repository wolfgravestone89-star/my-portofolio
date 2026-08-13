/* ═══════════════════════════════════════════════════════════════
   MIDNIGHT STUDIO — main.js
   Nav scroll behaviour · Mobile hamburger · Scroll-reveal
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── NAV: add .scrolled class when page scrolls ─────────── */
  const nav = document.getElementById('nav');

  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 24);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  /* ─── MOBILE HAMBURGER ────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  hamburger.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', function (e) {
    if (
      navLinks.classList.contains('open') &&
      !navLinks.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  /* ─── SCROLL-REVEAL ───────────────────────────────────────── */
  // Add .reveal to elements we want to animate in
  const revealSelectors = [
    '.section__title',
    '.section__subtitle',
    '.project-card',
    '.skills__group',
    '.contact__copy',
    '.contact .btn',
    '.contact__social',
  ];

  // Mark elements with the reveal class
  revealSelectors.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el, i) {
      el.classList.add('reveal');
      // Stagger cards / groups
      if (
        el.classList.contains('project-card') ||
        el.classList.contains('skills__group')
      ) {
        el.style.transitionDelay = (i % 3) * 80 + 'ms';
      }
    });
  });

  // IntersectionObserver to trigger .visible
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // fire once
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });

  /* ─── HERO: skip reveal (always visible) ─────────────────── */
  // Hero content should be visible immediately without scroll trigger
  document.querySelectorAll('.hero .reveal').forEach(function (el) {
    el.classList.add('visible');
    el.style.transitionDelay = '0ms';
  });

})();
