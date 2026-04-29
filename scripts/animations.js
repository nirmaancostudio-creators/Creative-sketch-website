/* ============================================================
   ANIMATIONS.JS — GSAP ScrollTrigger enhancements
   Loads after main.js; gracefully degrades if GSAP unavailable
   ============================================================ */

(function () {
  'use strict';

  /* ---- Wait for GSAP ---- */
  function initGSAP() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---- Hero Parallax Grain ---- */
    if (!prefersReduced) {
      gsap.to('#hero .hero-bg-decoration', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    /* ---- Method Section: Sequential Step Reveal ---- */
    const steps = document.querySelectorAll('#method .process-step');
    steps.forEach((step, i) => {
      gsap.fromTo(step,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: prefersReduced ? 0.2 : 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: step,
            start: 'top 82%',
            toggleActions: 'play none none none'
          },
          delay: prefersReduced ? 0 : i * 0.15
        }
      );
    });

    /* ---- Method Artwork Parallax ---- */
    if (!prefersReduced) {
      gsap.to('.method-artwork-frame', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: '#method',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5
        }
      });
    }

    /* ---- Archive Cards Stagger (backup to IntersectionObserver) ---- */
    const archiveGrid = document.querySelector('.archive-grid');
    if (archiveGrid) {
      gsap.fromTo(archiveGrid.children,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: prefersReduced ? 0.2 : 0.55,
          ease: 'power2.out',
          stagger: prefersReduced ? 0 : 0.1,
          scrollTrigger: {
            trigger: archiveGrid,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    }

    /* ---- Section Title Reveals ---- */
    const sectionTitles = document.querySelectorAll('.section-title.display-font');
    sectionTitles.forEach(title => {
      gsap.fromTo(title,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: prefersReduced ? 0.2 : 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    /* ---- About Stats Count-up ---- */
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(el => {
      const text = el.textContent.trim();
      const num = parseInt(text.replace(/\D/g, ''), 10);
      const suffix = text.replace(/[\d]/g, '');

      if (!isNaN(num) && num > 0 && suffix !== text) {
        gsap.fromTo({ val: 0 },
          { val: 0 },
          {
            val: num,
            duration: prefersReduced ? 0 : 1.8,
            ease: 'power2.out',
            onUpdate: function () {
              el.textContent = Math.round(this.targets()[0].val) + suffix;
            },
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      }
    });

    /* ---- Testimonial Bubbles Stagger ---- */
    const bubbles = document.querySelectorAll('.testimonial-bubble');
    if (bubbles.length) {
      gsap.fromTo(bubbles,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: prefersReduced ? 0.2 : 0.6,
          ease: 'power2.out',
          stagger: prefersReduced ? 0 : 0.15,
          scrollTrigger: {
            trigger: '.testimonials-grid',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    }

    /* ---- Contact Section Reveal ---- */
    gsap.fromTo('.contact-inner > *',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: prefersReduced ? 0.2 : 0.7,
        ease: 'power2.out',
        stagger: prefersReduced ? 0 : 0.2,
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    /* ---- Tool Cards Stagger ---- */
    gsap.fromTo('.tool-card',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: prefersReduced ? 0.2 : 0.5,
        ease: 'power2.out',
        stagger: prefersReduced ? 0 : 0.08,
        scrollTrigger: {
          trigger: '.tools-strip',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );

    /* ---- Footer Fade ---- */
    gsap.fromTo('#footer .footer-inner',
      { opacity: 0 },
      {
        opacity: 1,
        duration: prefersReduced ? 0.2 : 0.8,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: '#footer',
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      }
    );

    /* ---- Crosshatch Dividers via GSAP ---- */
    document.querySelectorAll('.crosshatch-line').forEach((line, i) => {
      gsap.fromTo(line,
        { strokeDashoffset: 1200 },
        {
          strokeDashoffset: 0,
          duration: prefersReduced ? 0.2 : 1.2,
          ease: 'power2.inOut',
          delay: i * 0.15,
          scrollTrigger: {
            trigger: line.closest('.crosshatch-divider'),
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    /* ---- Progress Bar ---- */
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
      gsap.fromTo(progressFill,
        { width: '0%' },
        {
          width: '68%',
          duration: prefersReduced ? 0.2 : 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: progressFill,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }

    /* ---- Hero Status Badge ---- */
    gsap.fromTo('.hero-status',
      { opacity: 0 },
      { opacity: 1, duration: prefersReduced ? 0.2 : 0.6, delay: 0.1 }
    );

    /* ---- Hero Subtitle + CTA ---- */
    gsap.fromTo(['.hero-subtitle', '.hero-cta-group'],
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: prefersReduced ? 0.2 : 0.7,
        ease: 'power3.out',
        stagger: prefersReduced ? 0 : 0.15,
        delay: prefersReduced ? 0 : 0.7
      }
    );
  }

  /* ---- Init on DOM Ready ---- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGSAP);
  } else {
    initGSAP();
  }

})();
