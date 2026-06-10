// Nav: add solid background on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// Mobile menu toggle
const toggle = document.getElementById('nav-toggle');
const links  = document.getElementById('nav-links');
const icon   = toggle.querySelector('i');

toggle.addEventListener('click', () => {
  const isOpen = links.classList.toggle('open');
  icon.classList.toggle('fa-bars',  !isOpen);
  icon.classList.toggle('fa-times',  isOpen);
});

// Close mobile menu when a nav link is clicked
links.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    links.classList.remove('open');
    icon.classList.replace('fa-times', 'fa-bars');
  });
});

// Scroll-reveal for sections and cards
const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.project-card, .skill-group, .stat-card, .contact-item, .about-text p, .section-title'
).forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});
