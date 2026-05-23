/* ============================================================
   PROGRESS BAR
   ============================================================ */
const progressBar = document.createElement('div');
progressBar.className = 'progress-bar';
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
});

/* ============================================================
   SECTION DOTS NAV
   ============================================================ */
const sections = Array.from(document.querySelectorAll('.comp-section, .hero-section'));
const dotsContainer = document.createElement('div');
dotsContainer.className = 'section-dots';

sections.forEach((sec, i) => {
  const dot = document.createElement('div');
  dot.className = 'dot';
  dot.title = sec.querySelector('.comp-title, .hero-title')?.textContent?.trim() || '';
  dot.addEventListener('click', () => {
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  dotsContainer.appendChild(dot);
});

document.body.appendChild(dotsContainer);

/* ============================================================
   INTERSECTION OBSERVER — reveal + active dot + nav link
   ============================================================ */
const dots = Array.from(dotsContainer.querySelectorAll('.dot'));
const navLinks = Array.from(document.querySelectorAll('.nav-links a'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Reveal animation
      entry.target.classList.add('visible');

      // Active dot
      const idx = sections.indexOf(entry.target);
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));

      // Active nav link
      const id = entry.target.id;
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + id);
      });
    }
  });
}, {
  threshold: 0.25,
  rootMargin: '-10% 0px -10% 0px'
});

sections.forEach(sec => observer.observe(sec));

/* ============================================================
   PARALLAX ORBS (subtle mouse tracking)
   ============================================================ */
const orbs = document.querySelectorAll('.orb');
document.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  orbs.forEach((orb, i) => {
    const factor = (i + 1) * 12;
    orb.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
  });
});

/* ============================================================
   STEP STAGGER ANIMATION
   ============================================================ */
const stepObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const steps = entry.target.querySelectorAll('.step');
      steps.forEach((step, i) => {
        step.style.opacity = '0';
        step.style.transform = 'translateX(20px)';
        setTimeout(() => {
          step.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          step.style.opacity = '1';
          step.style.transform = 'translateX(0)';
        }, i * 100);
      });
      stepObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.comp-content').forEach(el => stepObserver.observe(el));

/* ============================================================
   SMOOTH SCROLL OFFSET (account for fixed nav)
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--banner-h')) +
      parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h'));
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
