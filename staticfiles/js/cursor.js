/* ============================================================
   CUSTOM ANIMATED CURSOR — cursor.js
   Changes shape/color per section, per element type
   ============================================================ */

class CursorController {
  constructor() {
    this.dot = document.getElementById('cursor-dot');
    this.ring = document.getElementById('cursor-ring');
    this.text = document.getElementById('cursor-text');

    this.mouseX = -100;
    this.mouseY = -100;
    this.ringX = -100;
    this.ringY = -100;

    this.isTouch = window.matchMedia('(hover: none)').matches;
    if (this.isTouch) return;

    this.init();
  }

  init() {
    // Track raw mouse
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
      this.dot.style.left = e.clientX + 'px';
      this.dot.style.top = e.clientY + 'px';
    });

    // Smooth lag ring
    this.animateRing();

    // Click effect
    document.addEventListener('mousedown', () => {
      document.body.classList.add('cursor-click');
      setTimeout(() => document.body.classList.remove('cursor-click'), 200);
    });

    // Interactive elements
    this.bindElements();

    // Section-based color swap
    this.initSectionObserver();
  }

  animateRing() {
    const lerp = (start, end, factor) => start + (end - start) * factor;

    const animate = () => {
      this.ringX = lerp(this.ringX, this.mouseX, 0.12);
      this.ringY = lerp(this.ringY, this.mouseY, 0.12);
      this.ring.style.left = this.ringX + 'px';
      this.ring.style.top = this.ringY + 'px';
      if (this.text) {
        this.text.style.left = this.ringX + 'px';
        this.text.style.top = this.ringY + 'px';
      }
      requestAnimationFrame(animate);
    };
    animate();
  }

  bindElements() {
    // Hover-able buttons with custom label
    const hoverMap = [
      { sel: '.btn-primary', label: 'Explore', cls: 'cursor-hover' },
      { sel: '.btn-secondary', label: 'Open', cls: 'cursor-hover' },
      { sel: '.btn-submit', label: 'Send', cls: 'cursor-hover' },
      { sel: '.proj-link.demo', label: 'View', cls: 'cursor-hover' },
      { sel: '.proj-link.github', label: 'Code', cls: 'cursor-hover' },
      { sel: '.nav-cta', label: 'Hire', cls: 'cursor-hover' },
      { sel: '.project-card', label: 'View', cls: 'cursor-hover' },
      { sel: '#scroll-top', label: 'Top', cls: 'cursor-hover' },
    ];

    hoverMap.forEach(({ sel, label, cls }) => {
      document.querySelectorAll(sel).forEach(el => {
        el.addEventListener('mouseenter', () => {
          document.body.classList.add(cls);
          if (this.text) this.text.textContent = label;
        });
        el.addEventListener('mouseleave', () => {
          document.body.classList.remove(cls);
        });
      });
    });

    // Link hover (subtle ring change)
    document.querySelectorAll('a:not(.btn-primary):not(.btn-secondary):not(.nav-cta):not(.proj-link)').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-link'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-link'));
    });

    // Form inputs
    document.querySelectorAll('.form-input, .form-textarea').forEach(el => {
      el.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-link');
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-link');
      });
    });
  }

  initSectionObserver() {
    const sectionColors = {
      'hero':       '#00D9FF',
      'about':      '#7B61FF',
      'skills':     '#00D9FF',
      'experience': '#7B61FF',
      'projects':   '#00D9FF',
      'contact':    '#7B61FF',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const color = sectionColors[id] || '#00D9FF';
          this.ring.style.setProperty('border-color', `${color}90`);
          this.dot.style.setProperty('background', color);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('section[id]').forEach(sec => observer.observe(sec));
  }
}

// Initialize cursor when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new CursorController();
});
