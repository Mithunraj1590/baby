(function () {
  'use strict';

  // --- Header scroll effect
  const header = document.querySelector('.header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // --- Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-label', navLinks.classList.contains('open') ? 'Close menu' : 'Open menu');
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // --- Testimonials slider
  const testimonials = document.querySelectorAll('.testimonial');
  const dots = document.querySelectorAll('.testimonial-dots .dot');
  let currentTestimonial = 0;
  let testimonialInterval;

  function showTestimonial(index) {
    if (index < 0) index = testimonials.length - 1;
    if (index >= testimonials.length) index = 0;
    currentTestimonial = index;
    testimonials.forEach((t, i) => t.classList.toggle('active', i === index));
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  }

  function nextTestimonial() {
    showTestimonial(currentTestimonial + 1);
  }

  if (dots.length) {
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        showTestimonial(i);
        clearInterval(testimonialInterval);
        testimonialInterval = setInterval(nextTestimonial, 5000);
      });
    });
    testimonialInterval = setInterval(nextTestimonial, 5000);
  }

  // --- Booking modal
  const modal = document.getElementById('booking-modal');
  const openBookingTriggers = document.querySelectorAll('.js-open-booking-modal');
  const closeBookingTriggers = document.querySelectorAll('.js-close-booking-modal');
  const dateInput = document.getElementById('date');
  const bookingForm = document.getElementById('booking-form');
  const bookingModalFormWrap = document.getElementById('booking-modal-form-wrap');
  const bookingSuccess = document.getElementById('booking-success');
  const bookAnotherBtn = document.getElementById('book-another');

  function openBookingModal() {
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    // Reset to form view when opening
    if (bookingModalFormWrap) bookingModalFormWrap.classList.remove('hidden');
    if (bookingSuccess) bookingSuccess.classList.add('hidden');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }
  }

  function closeBookingModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  openBookingTriggers.forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openBookingModal();
    });
  });

  closeBookingTriggers.forEach((el) => {
    el.addEventListener('click', closeBookingModal);
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.classList.contains('modal-overlay')) {
        closeBookingModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
      closeBookingModal();
    }
  });

  // --- Booking form submit
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(bookingForm);
      const data = Object.fromEntries(formData);
      console.log('Booking request:', data);

      if (bookingModalFormWrap) bookingModalFormWrap.classList.add('hidden');
      if (bookingSuccess) bookingSuccess.classList.remove('hidden');
    });
  }

  if (bookAnotherBtn && bookingModalFormWrap && bookingSuccess) {
    bookAnotherBtn.addEventListener('click', () => {
      bookingSuccess.classList.add('hidden');
      bookingModalFormWrap.classList.remove('hidden');
      bookingForm?.reset();
    });
  }

  // --- Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '#booking') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
