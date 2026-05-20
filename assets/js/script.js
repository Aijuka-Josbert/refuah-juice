document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('[data-nav-toggle]');
  const navLinks = document.querySelector('[data-nav-links]');
  const year = document.querySelector('[data-year]');
  const reveals = document.querySelectorAll('[data-reveal]');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  if (header && toggle && navLinks) {
    const closeNav = () => {
      header.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) {
        closeNav();
      }
    });
  }

  if ('IntersectionObserver' in window && reveals.length > 0) {
    const observer = new IntersectionObserver(
      (entries, io) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    reveals.forEach((element) => observer.observe(element));
  } else {
    reveals.forEach((element) => element.classList.add('visible'));
  }
});

function openWhatsApp(itemName) {
  const phoneNumber = '256703308330';
  const itemLabel = itemName || 'General Inquiry';
  const messageLines = [
    'Hello Refuah Juice,',
    '',
    'I would like to place an order or ask about your menu.',
    `Item: ${itemLabel}`,
    '',
    'Healing in every sip.',
  ];

  const encodedMessage = encodeURIComponent(messageLines.join('\n'));
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  window.open(whatsappLink, '_blank', 'noopener,noreferrer');
}