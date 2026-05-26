/* ============================================================
   MAIN JAVASCRIPT — main.js
   GSAP animations, ScrollTrigger timeline, Tilt.js, and page interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Nav Toggle
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.nav-mobile');
  const closeBtn = document.querySelector('.nav-close');
  const mobileLinks = document.querySelectorAll('.nav-mobile a');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.add('open');
    });

    closeBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
      });
    });
  }

  // Navbar background change on scroll
  const nav = document.querySelector('nav');
  const scrollTopBtn = document.getElementById('scroll-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  // Scroll to Top action
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Typewriter effect in Hero Section
  const wordsEl = document.getElementById('typewriter-words');
  let words = [
    "Full Stack Developer",
    "Django Developer",
    "Mobile App Developer",
    "ML & Data Analytics Enthusiast"
  ];
  if (wordsEl && wordsEl.getAttribute('data-words')) {
    words = wordsEl.getAttribute('data-words').split(',').map(w => w.trim()).filter(w => w.length > 0);
  }
  let wordIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  const targetSub = document.querySelector('.hero-subtitle');

  function typeEffect() {
    if (!targetSub) return;
    const currentWord = words[wordIdx];
    let displayText = currentWord.substring(0, charIdx);
    
    // Format each segment cleanly
    targetSub.innerHTML = `<span>${displayText}</span><span class="type-sep">|</span>`;

    if (!isDeleting && charIdx < currentWord.length) {
      charIdx++;
      setTimeout(typeEffect, 100);
    } else if (isDeleting && charIdx > 0) {
      charIdx--;
      setTimeout(typeEffect, 50);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) {
        wordIdx = (wordIdx + 1) % words.length;
      }
      setTimeout(typeEffect, isDeleting ? 1200 : 500);
    }
  }

  // Wait for loader exit to trigger typewriter and GSAP entry animations
  window.addEventListener('loaderFinished', () => {
    // Start typewriter
    typeEffect();

    // GSAP Hero Entrance Timeline
    const tl = gsap.timeline();
    
    tl.to('.nav-logo, .nav-links li, .nav-cta, .nav-hamburger', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power3.out'
    });

    tl.to('.hero-eyebrow', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out'
    }, '-=0.4');

    tl.to('.hero-name .first-name, .hero-name .last-name', {
      y: '0%',
      duration: 1,
      ease: 'power4.out',
      stagger: 0.1
    }, '-=0.6');

    tl.to('.hero-subtitle', {
      y: '0%',
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.6');

    tl.to('.hero-cta-group', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.4');

    tl.to('.hero-scroll-hint', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out'
    }, '-=0.2');

    // Floating shapes subtle drift
    gsap.to('.hero-shape-1', {
      x: '+=30',
      y: '-=50',
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
    gsap.to('.hero-shape-2', {
      x: '-=40',
      y: '+=30',
      duration: 10,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Parallax mouse movements on background elements
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX - window.innerWidth / 2) * 0.015;
      const y = (e.clientY - window.innerHeight / 2) * 0.015;
      gsap.to('.hero-shapes', {
        x: x,
        y: y,
        duration: 1,
        ease: 'power2.out'
      });
    });

    // Initialize general scroll reveals
    initScrollReveals();
  });

  // GSAP ScrollTrigger animations
  function initScrollReveals() {
    gsap.registerPlugin(ScrollTrigger);

    // Experience section - timeline fill line animation
    const timelineFill = document.querySelector('.timeline-line-fill');
    if (timelineFill) {
      gsap.to(timelineFill, {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 20%',
          end: 'bottom 20%',
          scrub: true,
        }
      });
    }

    // Timeline dots trigger glow when scrolled past
    document.querySelectorAll('.timeline-item').forEach(item => {
      const dot = item.querySelector('.timeline-dot');
      gsap.to(dot, {
        backgroundColor: '#00D9FF',
        scale: 1.25,
        scrollTrigger: {
          trigger: item,
          start: 'top 30%',
          toggleActions: 'play reverse play reverse'
        }
      });
    });

    // Animate stats counter numbers when visible
    document.querySelectorAll('.stat-number').forEach(stat => {
      const val = parseInt(stat.getAttribute('data-value'));
      gsap.fromTo(stat, 
        { textContent: 0 },
        { 
          textContent: val,
          duration: 2,
          ease: 'power2.out',
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: stat,
            start: 'top 85%',
          }
        }
      );
    });

    // Animate skill progress bars fill on entry
    document.querySelectorAll('.skill-progress-fill').forEach(fill => {
      const p = fill.getAttribute('data-progress');
      gsap.to(fill, {
        width: `${p}%`,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: fill,
          start: 'top 90%',
        }
      });
    });

    // Universal Scroll Reveal triggers
    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    revealEls.forEach(el => {
      gsap.to(el, {
        y: 0,
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });
    });
  }

  // 3D Card Tilt Initialization (Vanilla Tilt config fallback or direct object properties)
  const projCards = document.querySelectorAll('.project-card');
  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(projCards, {
      max: 12,
      speed: 400,
      glare: true,
      'max-glare': 0.15,
      perspective: 1000
    });
  }

  // Handle AJAX Contact Form submission
  const contactForm = document.getElementById('contact-form');
  const formMsg = document.getElementById('form-message');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.btn-submit');
      const submitBtnTxt = submitBtn.querySelector('span');
      const origText = submitBtnTxt.innerHTML;

      submitBtnTxt.innerHTML = 'Sending...';
      submitBtn.disabled = true;

      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      fetch('/contact/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCookie('csrftoken')
        },
        body: JSON.stringify({ name, email, message })
      })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          formMsg.className = 'form-message success';
          formMsg.textContent = data.message;
          contactForm.reset();
        } else {
          formMsg.className = 'form-message error';
          formMsg.textContent = data.error || 'Something went wrong.';
        }
      })
      .catch(err => {
        formMsg.className = 'form-message error';
        formMsg.textContent = 'Server communication error. Please try again.';
      })
      .finally(() => {
        submitBtnTxt.innerHTML = origText;
        submitBtn.disabled = false;
      });
    });
  }

  // CSRF token retrieval helper
  function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
      const cookies = document.cookie.split(';');
      for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].trim();
        if (cookie.substring(0, name.length + 1) === (name + '=')) {
          cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
          break;
        }
      }
    }
    return cookieValue;
  }
});
