document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  const cursor = document.querySelector('.cursor');
  window.addEventListener('mousemove', (e) => {
    gsap.to(cursor, { duration: 0.2, x: e.clientX, y: e.clientY });
  });
  document
    .querySelectorAll('a, button, .gallery-item, .panel')
    .forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
      el.addEventListener('mouseleave', () =>
        cursor.classList.remove('hovered')
      );
    });

  gsap.from('.hero-content h1 span', {
    y: 100,
    opacity: 0,
    stagger: 0.05,
    duration: 1.5,
    ease: 'power4.out',
    delay: 0.5,
  });
  gsap.from('#hero-subtitle', {
    opacity: 0,
    y: 20,
    duration: 1,
    delay: 1.5,
  });

  gsap.from('#intro-text', {
    scrollTrigger: {
      trigger: '#intro-text',
      start: 'top 80%',
    },
    opacity: 0,
    y: 50,
    duration: 1.5,
    ease: 'power3.out',
  });

  gsap.to('#formative-img', {
    yPercent: -20,
    ease: 'none',
    scrollTrigger: {
      trigger: '#formative-img',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });

  gsap.to('#voice-img', {
    yPercent: -20,
    ease: 'none',
    scrollTrigger: {
      trigger: '#voice-img',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });

  const panels = gsap.utils.toArray('.panel');
  gsap.to(panels, {
    xPercent: -100 * (panels.length - 1),
    ease: 'none',
    scrollTrigger: {
      trigger: '.horizontal-scroll-section',
      pin: true,
      scrub: 1,
      snap: 1 / (panels.length - 1),
      end: () => '+=' + document.querySelector('.panels-container').offsetWidth,
    },
  });

  gsap.from('.gallery-item', {
    scrollTrigger: {
      trigger: '.gallery-grid',
      start: 'top 80%',
    },
    opacity: 0,
    y: 50,
    stagger: 0.1,
    duration: 1,
  });

  const quote = document.getElementById('quote-text');
  const words = quote.innerText.split(' ');
  quote.innerHTML = words.map((word) => `${word}`).join(' ');

  gsap.fromTo(
    quote.querySelectorAll('span'),
    { opacity: 0.1 },
    {
      opacity: 1,
      duration: 1,
      stagger: 0.1,
      scrollTrigger: {
        trigger: quote,
        start: 'top 70%',
        end: 'center 40%',
        scrub: true,
      },
    }
  );

  // --- General Fade-in for other sections ---
  const sections = document.querySelectorAll('.content-section > div');
  sections.forEach((section) => {
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 60,
      duration: 1.2,
      ease: 'power3.out',
    });
  });

  // --- 5. Star Canvas Animation ---
  const canvas = document.getElementById('star-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let canvasSize;

  function resizeCanvas() {
    canvasSize = canvas.offsetWidth;
    canvas.width = canvasSize;
    canvas.height = canvasSize * 0.7;
    initStars();
  }

  function initStars() {
    stars = [];
    for (let i = 0; i < 200; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
      });
    }
  }

  function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(212, 175, 55, 0.8)';

    stars.forEach((star) => {
      star.x += star.vx;
      star.y += star.vy;

      if (star.x < 0 || star.x > canvas.width) star.vx = -star.vx;
      if (star.y < 0 || star.y > canvas.height) star.vy = -star.vy;

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  animate();
});