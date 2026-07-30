(function () {
  'use strict';

  const body = document.body;
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const year = document.getElementById('year');
  const packageButtons = document.querySelectorAll('[data-filter]');
  const packageRows = document.querySelectorAll('.package-row');
  const quickButtons = document.querySelectorAll('[data-quick-duration]');
  const quickPrice = document.getElementById('quick-price');
  const mobilePrice = document.getElementById('mobile-price');
  const prices = { 60: 85, 90: 120, 120: 155 };

  window.addEventListener('DOMContentLoaded', function () {
    requestAnimationFrame(function () { body.classList.add('is-ready'); });
  });

  if (year) year.textContent = new Date().getFullYear();

  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  packageButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const filter = button.dataset.filter;
      packageButtons.forEach(function (item) { item.classList.remove('is-active'); });
      button.classList.add('is-active');
      packageRows.forEach(function (row) {
        row.hidden = filter !== 'all' && row.dataset.category !== filter;
      });
    });
  });

  quickButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const duration = button.dataset.quickDuration;
      quickButtons.forEach(function (item) { item.classList.remove('is-active'); });
      button.classList.add('is-active');
      quickPrice.textContent = '$' + prices[duration];
      mobilePrice.textContent = 'from $' + prices[duration];
      const option = document.querySelector('input[name="lesson"][value="' + duration + '-minute lesson"]');
      if (option) option.checked = true;
      document.dispatchEvent(new CustomEvent('booking:selectionChanged'));
    });
  });

  document.querySelectorAll('.lesson-select, .package-select').forEach(function (button) {
    button.addEventListener('click', function () {
      const plan = button.dataset.plan;
      const target = document.querySelector('input[name="lesson"][value="' + plan + '"]');
      if (target) target.checked = true;
      document.dispatchEvent(new CustomEvent('booking:selectionChanged'));
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    });
  });

  const track = document.getElementById('review-track');
  const prev = document.getElementById('review-prev');
  const next = document.getElementById('review-next');
  if (track && prev && next) {
    let index = 0;
    const total = track.children.length;
    function move() { track.style.transform = 'translateX(-' + (index * 100) + '%)'; }
    prev.addEventListener('click', function () { index = (index - 1 + total) % total; move(); });
    next.addEventListener('click', function () { index = (index + 1) % total; move(); });
  }
})();
