document.addEventListener('DOMContentLoaded', function () {

  // ===== Initialize Lucide Icons =====
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ===== Header scroll effect =====
  const header = document.getElementById('header');

  function handleHeaderScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll();

  // ===== Mobile menu toggle =====
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuIcon = document.getElementById('menuIcon');
  const closeIcon = document.getElementById('closeIcon');
  let mobileOpen = false;

  mobileToggle.addEventListener('click', function () {
    mobileOpen = !mobileOpen;
    if (mobileOpen) {
      mobileMenu.classList.add('open');
      menuIcon.style.display = 'none';
      closeIcon.style.display = 'block';
    } else {
      mobileMenu.classList.remove('open');
      menuIcon.style.display = 'block';
      closeIcon.style.display = 'none';
    }
  });

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileOpen = false;
      mobileMenu.classList.remove('open');
      menuIcon.style.display = 'block';
      closeIcon.style.display = 'none';
    });
  });

  // ===== Scroll animations (IntersectionObserver) =====
  const animatedElements = document.querySelectorAll('.animate-in-view');

  const scrollObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.15
  });

  animatedElements.forEach(function (el) {
    scrollObserver.observe(el);
  });

  // ===== Count-up animation for metrics =====
  const metrics = document.querySelectorAll('.metric[data-count]');

  function animateCountUp(el) {
    const end = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const valueEl = el.querySelector('.metric-value');
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * end);

      valueEl.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  const metricObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCountUp(entry.target);
        metricObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });

  metrics.forEach(function (m) {
    metricObserver.observe(m);
  });

  // ===== Back to top button =====
  var btnTop = document.getElementById('btnTop');
  if (btnTop) {
    btnTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
