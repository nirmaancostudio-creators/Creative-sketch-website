/* ============================================================
   MAIN.JS — Init, scroll progress, smooth scroll, nav, observers
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Scroll Progress Bar ---- */
  const progressBar = document.getElementById('scroll-progress');
  function updateScrollProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;
    progressBar.style.transform = `scaleX(${progress})`;
  }

  /* ---- Nav Scroll State ---- */
  const nav = document.getElementById('main-nav');
  function updateNav() {
    if (!nav) return;
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', () => {
    updateScrollProgress();
    updateNav();
    updateActiveSectionNav();
  }, { passive: true });

  updateScrollProgress();
  updateNav();

  /* ---- Active Section Navigation ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');

  function updateActiveSectionNav() {
    const scrollY = window.scrollY + 100;
    let currentSection = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSection = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === currentSection);
    });
  }

  /* ---- Smooth Scroll for Anchors ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = nav ? nav.offsetHeight : 64;
        const targetY = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetY, behavior: 'smooth' });

        // Close mobile nav if open
        closeMobileNav();
      }
    });
  });

  /* ---- Mobile Nav ---- */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  let mobileNavOpen = false;

  function openMobileNav() {
    mobileNavOpen = true;
    hamburger.classList.add('open');
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Close navigation menu');
  }

  function closeMobileNav() {
    mobileNavOpen = false;
    if (hamburger) hamburger.classList.remove('open');
    if (mobileNav) mobileNav.classList.remove('open');
    document.body.style.overflow = '';
    if (hamburger) {
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Open navigation menu');
    }
  }

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      mobileNavOpen ? closeMobileNav() : openMobileNav();
    });
  }

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNavOpen) closeMobileNav();
  });

  /* ---- Intersection Observer: Fade / Slide Animations ---- */
  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-up, .fade-in, .slide-right, .stagger-children, .process-step').forEach(el => {
    fadeObserver.observe(el);
  });

  /* ---- Crosshatch Dividers ---- */
  const dividerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.crosshatch-line').forEach((line, i) => {
          setTimeout(() => line.classList.add('drawn'), i * 120);
        });
        dividerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.crosshatch-divider').forEach(el => {
    dividerObserver.observe(el);
  });

  /* ---- Hero Word-by-Word Animation ---- */
  function setupHeroHeadline() {
    const headline = document.querySelector('.hero-headline');
    if (!headline) return;

    const lines = headline.querySelectorAll('.hero-headline-line');
    let wordIndex = 0;

    lines.forEach(line => {
      const text = line.textContent;
      const words = text.trim().split(/\s+/);
      line.innerHTML = '';

      words.forEach((word, wi) => {
        const span = document.createElement('span');
        span.className = 'anim-word';
        span.style.transitionDelay = `${0.3 + wordIndex * 0.1}s`;

        // Check for accent words
        const cleanWord = word.replace(/[^a-zA-Z]/g, '');
        if (['RAW', 'CHARCOAL'].includes(cleanWord.toUpperCase())) {
          span.classList.add('accent-word');
          span.style.color = 'var(--accent)';
        }

        span.textContent = word;
        line.appendChild(span);

        if (wi < words.length - 1) {
          line.appendChild(document.createTextNode(' '));
        }
        wordIndex++;
      });
    });

    // Trigger animation
    requestAnimationFrame(() => {
      setTimeout(() => {
        headline.querySelectorAll('.anim-word').forEach(word => {
          word.classList.add('visible');
        });
      }, 200);
    });
  }

  setupHeroHeadline();

  /* ---- Tools Drag Scroll ---- */
  const toolsScroll = document.querySelector('.tools-scroll-container');
  if (toolsScroll) {
    let isDragging = false;
    let startX;
    let scrollLeft;

    toolsScroll.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.pageX - toolsScroll.offsetLeft;
      scrollLeft = toolsScroll.scrollLeft;
      toolsScroll.style.cursor = 'grabbing';
    });

    toolsScroll.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - toolsScroll.offsetLeft;
      const walk = (x - startX) * 1.5;
      toolsScroll.scrollLeft = scrollLeft - walk;
    });

    ['mouseup', 'mouseleave'].forEach(event => {
      toolsScroll.addEventListener(event, () => {
        isDragging = false;
        toolsScroll.style.cursor = 'grab';
      });
    });
  }

  /* ---- Reduced Motion Check ---- */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.hero-artwork-card').forEach(el => {
      el.style.animation = 'none';
      el.style.opacity = '1';
      el.style.transform = 'rotate(-0.5deg)';
    });
  }

});
