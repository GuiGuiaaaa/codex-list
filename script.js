/* ===== Navbar scroll effect ===== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 80);
});

/* ===== Hamburger menu ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ===== Parallax stars background ===== */
const starsContainer = document.getElementById('stars');
const starCount = 80;

for (let i = 0; i < starCount; i++) {
  const star = document.createElement('div');
  const size = Math.random() * 3 + 1;
  Object.assign(star.style, {
    position: 'absolute',
    width: size + 'px',
    height: size + 'px',
    background: '#fff',
    borderRadius: '50%',
    left: Math.random() * 100 + '%',
    top: Math.random() * 100 + '%',
    opacity: Math.random() * 0.6 + 0.1,
    animation: 'twinkle ' + (Math.random() * 3 + 2) + 's ease-in-out infinite',
    animationDelay: Math.random() * 3 + 's'
  });
  starsContainer.appendChild(star);
}

// Inject twinkle keyframe
const twinkleStyle = document.createElement('style');
twinkleStyle.textContent = `
  @keyframes twinkle {
    0%, 100% { opacity: 0.15; }
    50% { opacity: 0.7; }
  }
`;
document.head.appendChild(twinkleStyle);

// Parallax effect on scroll
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  starsContainer.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
});

/* ===== Scroll-triggered animations ===== */
const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -60px 0px' };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

/* ===== Smooth anchor offset for fixed navbar ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'));
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});