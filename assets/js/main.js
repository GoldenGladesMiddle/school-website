document.addEventListener('DOMContentLoaded', () => {
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  const dropdownTriggers = document.querySelectorAll('.dropdown-trigger');
  const subTriggers = document.querySelectorAll('.has-sub > a');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  dropdownTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const parent = trigger.parentElement;

      if (parent && parent.parentElement) {
        parent.parentElement.querySelectorAll(':scope > .open').forEach((openItem) => {
          if (openItem !== parent) openItem.classList.remove('open');
        });
      }

      parent.classList.toggle('open');
    });
  });

  subTriggers.forEach((link) => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        const subMenu = link.nextElementSibling;
        if (subMenu && subMenu.classList.contains('sub-menu')) {
          const parentLi = link.parentElement;
          if (!parentLi.classList.contains('open')) {
            e.preventDefault();
            parentLi.classList.add('open');
          }
        }
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.site-header')) {
      document.querySelectorAll('.nav-item.open, .has-sub.open').forEach((item) => {
        item.classList.remove('open');
      });
    }
  });

  // Hero Rotating Slideshow
  const carousel = document.querySelector('.hero--carousel');
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll('.hero-slide'));
    const pauseBtn = document.getElementById('heroPause');
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');

    if (slides.length > 0) {
      let currentIndex = slides.findIndex((slide) => slide.classList.contains('is-active'));
      if (currentIndex < 0) currentIndex = 0;

      let isPaused = false;
      const intervalMs = 5500;

      const setSlide = (nextIndex) => {
        currentIndex = (nextIndex + slides.length) % slides.length;
        slides.forEach((slide, idx) => {
          slide.classList.toggle('is-active', idx === currentIndex);
        });
      };

      const syncPauseButton = () => {
        if (!pauseBtn) return;
        pauseBtn.textContent = isPaused ? '▶' : 'II';
        pauseBtn.setAttribute('aria-pressed', String(isPaused));
        pauseBtn.setAttribute('aria-label', isPaused ? 'Play slideshow' : 'Pause slideshow');
      };

      const timer = window.setInterval(() => {
        if (!isPaused && !document.hidden) {
          setSlide(currentIndex + 1);
        }
      }, intervalMs);

      pauseBtn?.addEventListener('click', () => {
        isPaused = !isPaused;
        syncPauseButton();
      });

      prevBtn?.addEventListener('click', () => {
        setSlide(currentIndex - 1);
      });

      nextBtn?.addEventListener('click', () => {
        setSlide(currentIndex + 1);
      });

      window.addEventListener('beforeunload', () => {
        window.clearInterval(timer);
      });
    }
  }
});
