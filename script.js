unction initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const colors = ['#e8b84b', '#3dcfb8', '#f0eee8'];
  const count = 28;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');

    const size  = Math.random() * 5 + 2;
    const left  = Math.random() * 100;
    const delay = Math.random() * 12;
    const dur   = Math.random() * 10 + 10;
    const color = colors[Math.floor(Math.random() * colors.length)];

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: -10px;
      background: ${color};
      animation-duration: ${dur}s;
      animation-delay: ${delay}s;
      filter: blur(${size > 5 ? 1 : 0}px);
    `;
    container.appendChild(p);
  }
}


function initSectionReveal() {
  const sections = document.querySelectorAll('.content-section');
  if (!sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  sections.forEach((section, i) => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(24px)';
    section.style.transition = `opacity 0.5s ease ${i * 0.12}s, transform 0.5s ease ${i * 0.12}s`;
    observer.observe(section);
  });
}


function initParallax() {
  const bg = document.querySelector('.bg-image');
  if (!bg) return;

  window.addEventListener('mousemove', (e) => {
    const xMove = (e.clientX / window.innerWidth - 0.5) * 12;
    const yMove = (e.clientY / window.innerHeight - 0.5) * 12;
    bg.style.transform = `scale(1.05) translate(${xMove}px, ${yMove}px)`;
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}


document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initSectionReveal();
  initParallax();
  initSmoothScroll();
});