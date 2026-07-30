(function () {
  'use strict';

  const form = document.getElementById('booking-form');
  if (!form) return;

  const steps = Array.from(form.querySelectorAll('.form-step'));
  const progressButtons = Array.from(document.querySelectorAll('[data-booking-step]'));
  const success = document.getElementById('booking-success');
  const summary = document.getElementById('booking-summary');
  const successName = document.getElementById('success-name');
  const bookingReference = document.getElementById('booking-reference');
  const downloadButton = document.getElementById('download-summary');
  const newBookingButton = document.getElementById('new-booking');
  let currentStep = 1;
  let lastSummaryText = '';

  const dateInput = form.querySelector('input[name="date"]');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.min = tomorrow.toISOString().split('T')[0];
  }

  function selected(name) {
    return form.querySelector('[name="' + name + '"]:checked');
  }

  function value(name) {
    const field = form.elements[name];
    return field ? String(field.value || '').trim() : '';
  }

  function goTo(step) {
    currentStep = Math.max(1, Math.min(step, 4));
    steps.forEach(function (section) { section.classList.toggle('is-active', Number(section.dataset.step) === currentStep); });
    progressButtons.forEach(function (button) {
      const number = Number(button.dataset.bookingStep);
      button.classList.toggle('is-active', number === currentStep);
      button.classList.toggle('is-complete', number < currentStep);
    });
    if (currentStep === 4) buildSummary();
  }

  function validateStep(step) {
    const section = steps.find(function (item) { return Number(item.dataset.step) === step; });
    if (!section) return true;
    let valid = true;
    section.querySelectorAll('[required]').forEach(function (field) {
      const wrapper = field.closest('.field');
      const fieldValid = field.type === 'email' ? field.checkValidity() : Boolean(field.value && field.checkValidity());
      if (wrapper) wrapper.classList.toggle('has-error', !fieldValid);
      if (!fieldValid) valid = false;
    });
    return valid;
  }

  function buildSummary() {
    const lesson = selected('lesson');
    const data = {
      Lesson: lesson ? lesson.value : '',
      Transmission: selected('transmission') ? selected('transmission').value : '',
      Learner: value('name'),
      Phone: value('phone'),
      Email: value('email'),
      'Pickup suburb': value('suburb'),
      Focus: value('focus'),
      Date: value('date') || 'To be confirmed',
      Time: selected('time') ? selected('time').value : 'To be confirmed',
      Instructor: value('instructor'),
      'Estimated price': lesson ? '$' + lesson.dataset.price + ' AUD' : ''
    };
    summary.innerHTML = Object.keys(data).map(function (key) {
      const className = key === 'Estimated price' ? 'summary-row summary-price' : 'summary-row';
      return '<div class="' + className + '"><span>' + key + '</span><strong>' + escapeHtml(data[key]) + '</strong></div>';
    }).join('');
    lastSummaryText = Object.keys(data).map(function (key) { return key + ': ' + data[key]; }).join('\n');
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"]/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[character];
    });
  }

  form.addEventListener('click', function (event) {
    const next = event.target.closest('.form-next');
    const back = event.target.closest('.form-back');
    if (next) {
      if (validateStep(currentStep)) goTo(currentStep + 1);
    }
    if (back) goTo(currentStep - 1);
  });

  progressButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const target = Number(button.dataset.bookingStep);
      if (target < currentStep) goTo(target);
    });
  });

  document.addEventListener('booking:selectionChanged', function () {
    buildSummary();
  });

  form.addEventListener('input', function (event) {
    const wrapper = event.target.closest('.field');
    if (wrapper) wrapper.classList.remove('has-error');
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const consent = form.elements.consent;
    const error = form.querySelector('.consent-error');
    if (!consent.checked) {
      error.classList.add('is-visible');
      return;
    }
    error.classList.remove('is-visible');
    buildSummary();
    const reference = 'SC-' + new Date().toISOString().slice(2,10).replace(/-/g,'') + '-' + Math.random().toString(36).slice(2,6).toUpperCase();
    successName.textContent = value('name').split(' ')[0] || 'learner';
    bookingReference.textContent = reference;
    try {
      localStorage.setItem('southernCrossBooking', JSON.stringify({ reference: reference, summary: lastSummaryText, createdAt: new Date().toISOString() }));
    } catch (errorStorage) { /* localStorage may be blocked for local files */ }
    form.hidden = true;
    success.hidden = false;
  });

  downloadButton.addEventListener('click', function () {
    const text = 'Southern Cross Driving School — Booking Request\n\n' + lastSummaryText + '\n\nThis is a front-end demonstration and is not a confirmed booking.';
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'southern-cross-booking-request.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  newBookingButton.addEventListener('click', function () {
    success.hidden = true;
    form.hidden = false;
    form.reset();
    goTo(1);
  });

  document.querySelectorAll('.package-select').forEach(function (button) {
    button.addEventListener('click', function () {
      const plan = button.dataset.plan;
      const input = form.querySelector('input[name="lesson"][value="' + plan + '"]');
      if (input) input.checked = true;
      goTo(1);
    });
  });
})();
