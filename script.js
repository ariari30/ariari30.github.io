document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.sidebar-nav .nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('.section[id]');
  const menuBtn = document.getElementById('menuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const revealElements = document.querySelectorAll('.reveal');

  // Experience tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const index = btn.dataset.index;

      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach(panel => {
        panel.classList.remove('active');
        panel.hidden = true;
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const targetPanel = document.querySelector(`.tab-panel[data-index="${index}"]`);
      if (targetPanel) {
        targetPanel.classList.add('active');
        targetPanel.hidden = false;
      }
    });

    btn.addEventListener('mouseenter', () => {
      if (window.matchMedia('(min-width: 1081px)').matches) {
        btn.click();
      }
    });
  });

  // Active nav link on scroll
  function updateActiveNav() {
    const scrollPos = window.scrollY + 200;
    let current = '';

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${current}`);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // Mobile menu
  menuBtn.addEventListener('click', () => {
    const isOpen = menuBtn.classList.toggle('open');
    mobileNav.classList.toggle('open', isOpen);
    menuBtn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('open');
      mobileNav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Reveal on scroll
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -80px 0px', threshold: 0.1 }
  );

  revealElements.forEach(el => observer.observe(el));

  // Stagger featured items
  document.querySelectorAll('.featured-item.reveal').forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.1}s`;
  });

  document.querySelectorAll('.goal-item.reveal').forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.08}s`;
  });
});
