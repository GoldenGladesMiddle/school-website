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
});