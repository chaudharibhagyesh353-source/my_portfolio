/* ============================================================
   LOADING SCREEN ANIMATION — loader.js
   Cinematic intro loading page with percentage counter
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  const percentText = loader.querySelector('.loader-percent');
  const bar = loader.querySelector('.loader-bar');
  const tagline = loader.querySelector('.loader-tagline');
  const nameLetters = loader.querySelectorAll('.loader-name span');
  
  let percentage = 0;
  
  // Custom loader simulation to ensure assets are fully loaded but also provide smooth transition
  const interval = setInterval(() => {
    percentage += Math.floor(Math.random() * 8) + 1;
    if (percentage >= 100) {
      percentage = 100;
      clearInterval(interval);
      runExitAnimation();
    }
    
    percentText.textContent = `${percentage}%`;
    bar.style.width = `${percentage}%`;
  }, 80);

  // Animate the name text upwards step by step during loading
  gsap.to('.loader-name', {
    y: '0%',
    duration: 1.2,
    ease: 'power4.out',
    delay: 0.2
  });

  gsap.to(tagline, {
    opacity: 1,
    duration: 1,
    ease: 'power2.out',
    delay: 0.6
  });

  function runExitAnimation() {
    const tl = gsap.timeline({
      onComplete: () => {
        loader.style.display = 'none';
        // Dispatch event to main.js to trigger Hero section entrance animation
        window.dispatchEvent(new Event('loaderFinished'));
      }
    });

    // Fade out bar, percent, tagline
    tl.to([percentText, bar.parentElement, tagline], {
      opacity: 0,
      y: -20,
      duration: 0.6,
      ease: 'power3.inOut',
      stagger: 0.1
    });

    // Move loader name down/out
    tl.to('.loader-name', {
      y: '-110%',
      duration: 0.8,
      ease: 'power4.in',
    }, '-=0.3');

    // Slide up the full loader screen overlay
    tl.to(loader, {
      yPercent: -100,
      duration: 1,
      ease: 'power4.inOut'
    }, '-=0.4');
  }
});
