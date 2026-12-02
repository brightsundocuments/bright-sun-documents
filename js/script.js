(() => {
  'use strict';
  const nav = document.querySelector('.site-nav');
  const backToTop = document.getElementById('backToTop');
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const onScroll = () => {
    const scrolled = window.scrollY > 35;
    nav?.classList.toggle('scrolled', scrolled);
    backToTop?.classList.toggle('show', window.scrollY > 450);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Close the Bootstrap mobile menu after selecting a section.
  document.querySelectorAll('.navbar .nav-link, .navbar .nav-cta').forEach(link => {
    link.addEventListener('click', () => {
      const menu = document.getElementById('mainNav');
      if (menu?.classList.contains('show') && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Reveal sections/cards as they enter the viewport.
  const revealTargets = document.querySelectorAll('.about-art, .about-section .col-lg-7, .service-card, .review-card, .contact-panel');
  revealTargets.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('visible'));
  }

  // The demo contact form prepares an email; it does not send data to a server.


const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const data = new FormData(form);

    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !email || !message) {
      if (formMessage) {
        formMessage.textContent = 'Please fill in all fields.';
        formMessage.className = 'form-message error';
      }
      return;
    }

    const to = 'brightsundocuments@gmail.com';

    const subject = `Enquiry from ${name}`;

    const body =
      `Name: ${name}\n` +
      `Email: ${email}\n\n` +
      `${message}`;

    const gmailUrl =
      'https://mail.google.com/mail/u/0/?view=cm&fs=1' +
      '&to=' + encodeURIComponent(to) +
      '&su=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    // Open Gmail in a new tab
    const gmailWindow = window.open(gmailUrl, '_blank');

    if (gmailWindow) {
      // Show message on your website
      if (formMessage) {
        formMessage.textContent =
          'Gmail opened! Please click Send to send your message.';

        formMessage.className = 'form-message success';

        // Hide message after 5 seconds
        setTimeout(function () {
          formMessage.textContent = '';
          formMessage.className = 'form-message';
        }, 5000);
      }

      form.reset();

    } else {
      if (formMessage) {
        formMessage.textContent =
          'Please allow pop-ups to open Gmail.';

        formMessage.className = 'form-message error';
      }
    }
  });
}


})();
