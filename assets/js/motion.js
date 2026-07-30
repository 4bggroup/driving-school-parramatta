(function () {
  'use strict';

  const html = document.documentElement;
  html.classList.remove('no-js');
  html.classList.add('motion-ready');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progress = document.querySelector('.scroll-progress span');
  const reveals = document.querySelectorAll('[data-reveal], .image-reveal');
  const counters = document.querySelectorAll('[data-count]');
  const parallaxItems = document.querySelectorAll('[data-parallax]');
  const tiltItems = document.querySelectorAll('[data-tilt]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    reveals.forEach(function (item) { observer.observe(item); });
  } else {
    reveals.forEach(function (item) { item.classList.add('is-visible'); });
  }

  if ('IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const target = Number(element.dataset.count || 0);
        const suffix = target === 95 ? '%' : target >= 1000 ? '+' : '';
        const duration = reduceMotion ? 0 : 1200;
        const start = performance.now();
        function tick(now) {
          const ratio = duration === 0 ? 1 : Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - ratio, 3);
          element.textContent = Math.round(target * eased) + suffix;
          if (ratio < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        countObserver.unobserve(element);
      });
    }, { threshold: .5 });
    counters.forEach(function (counter) { countObserver.observe(counter); });
  }

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    if (!reduceMotion) {
      parallaxItems.forEach(function (item) {
        const rect = item.getBoundingClientRect();
        const factor = Number(item.dataset.parallax || 0.05);
        const offset = (window.innerHeight * .5 - (rect.top + rect.height * .5)) * factor;
        item.style.transform = 'translate3d(0,' + offset.toFixed(2) + 'px,0)';
      });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    tiltItems.forEach(function (item) {
      item.addEventListener('mousemove', function (event) {
        const rect = item.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        item.style.transform = 'perspective(1000px) rotateX(' + (-y * 3.2).toFixed(2) + 'deg) rotateY(' + (x * 3.2).toFixed(2) + 'deg) translateY(-3px)';
      });
      item.addEventListener('mouseleave', function () { item.style.transform = ''; });
    });
  }

  // Never leave content hidden if an observer or animation fails.
  window.setTimeout(function () {
    document.querySelectorAll('[data-reveal], .image-reveal').forEach(function (item) {
      item.classList.add('is-visible');
    });
    document.body.classList.add('is-ready');
  }, 1800);

  document.querySelectorAll('img').forEach(function (image) {
    image.addEventListener('error', function () {
      image.classList.add('image-load-error');
      image.closest('.image-reveal')?.classList.add('is-visible');
      console.error('Image failed to load:', image.getAttribute('src'));
    });
  });
})();
