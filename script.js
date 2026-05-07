/* ══════════════════════════════════════════════════
   AZURE NAV — script.js
   Scroll detection · Active links · Mobile menu
   Scroll progress bar
   ══════════════════════════════════════════════════ */

(() => {
  'use strict';

  /* ─── DOM References ─────────────────────────── */
  const navbar        = document.getElementById('navbar');
  const hamburger     = document.getElementById('hamburger');
  const mobileMenu    = document.getElementById('mobileMenu');
  const scrollBar     = document.getElementById('scrollProgress');
  const navLinks      = document.querySelectorAll('.nav-link');
  const mobileLinks   = document.querySelectorAll('.mobile-link');
  const sections      = document.querySelectorAll('section[id]');

  /* ─── Scroll Threshold ───────────────────────── */
  const SCROLL_THRESHOLD = 60; // px before nav changes style

  /* ══════════════════════════════════════════════
     1. SCROLL HANDLER
        - Toggles .scrolled class on navbar
        - Updates scroll-progress bar width
        - Highlights active nav link
     ══════════════════════════════════════════════ */
  function handleScroll() {
    const scrollY   = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress  = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    /* Toggle frosted-glass state */
    navbar.classList.toggle('scrolled', scrollY > SCROLL_THRESHOLD);

    /* Update progress bar */
    scrollBar.style.width = `${Math.min(progress, 100)}%`;
    scrollBar.setAttribute('aria-valuenow', Math.round(progress));

    /* Update active link */
    highlightActiveSection(scrollY);
  }

  /* ══════════════════════════════════════════════
     2. ACTIVE SECTION HIGHLIGHT
        Checks which section is currently in view
        and marks the matching nav link as .active
     ══════════════════════════════════════════════ */
  function highlightActiveSection(scrollY) {
    let currentId = '';
    const offset  = window.innerHeight * 0.4; // trigger at 40% down viewport

    sections.forEach(section => {
      const sectionTop = section.offsetTop - offset;
      if (scrollY >= sectionTop) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === currentId);
    });
  }

  /* ══════════════════════════════════════════════
     3. HAMBURGER / MOBILE MENU TOGGLE
     ══════════════════════════════════════════════ */
  function toggleMobileMenu() {
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileMenu.setAttribute('aria-hidden',  !isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMobileMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden',  'true');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', toggleMobileMenu);

  /* Close mobile menu when a link is clicked */
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  /* Close mobile menu on outside click */
  document.addEventListener('click', e => {
    if (
      mobileMenu.classList.contains('open') &&
      !navbar.contains(e.target)
    ) {
      closeMobileMenu();
    }
  });

  /* ══════════════════════════════════════════════
     4. KEYBOARD ACCESSIBILITY
        ESC closes the mobile menu
     ══════════════════════════════════════════════ */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMobileMenu();
      hamburger.focus();
    }
  });

  /* ══════════════════════════════════════════════
     5. SMOOTH SCROLL (fallback for older browsers)
     ══════════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ══════════════════════════════════════════════
     6. RESIZE HANDLER
        Close mobile menu on desktop breakpoint
     ══════════════════════════════════════════════ */
  const mediaQuery = window.matchMedia('(min-width: 769px)');
  mediaQuery.addEventListener('change', e => {
    if (e.matches) closeMobileMenu();
  });

  /* ══════════════════════════════════════════════
     7. THROTTLED SCROLL LISTENER
        requestAnimationFrame throttle keeps the
        scroll handler efficient
     ══════════════════════════════════════════════ */
  let rafPending = false;

  window.addEventListener('scroll', () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(() => {
        handleScroll();
        rafPending = false;
      });
    }
  }, { passive: true });

  /* ─── Initial call (page may load already scrolled) ─ */
  handleScroll();

  /* ══════════════════════════════════════════════
     8. NAV LINK RIPPLE EFFECT
        Adds a brief highlight ripple on click
     ══════════════════════════════════════════════ */
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute;
        width:6px; height:6px;
        background: rgba(96,165,250,0.5);
        border-radius:50%;
        pointer-events:none;
        top:50%; left:50%;
        transform:translate(-50%,-50%) scale(0);
        animation: ripple-anim 0.5s ease-out forwards;
      `;

      // Inject keyframes once
      if (!document.querySelector('#ripple-style')) {
        const style = document.createElement('style');
        style.id = 'ripple-style';
        style.textContent = `
          @keyframes ripple-anim {
            to { transform: translate(-50%,-50%) scale(18); opacity: 0; }
          }
        `;
        document.head.appendChild(style);
      }

      this.style.position = 'relative';
      this.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });

})();
