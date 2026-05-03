/* =========================================================
   GMEL — Grenland Maritime Elektro
   Hero canvas (ocean wave / electrical signal hybrid)
   + scroll reveal + nav scroll state + footer year
   ========================================================= */

(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Footer year ----------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Nav scroll state ----------
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Reveal on scroll ----------
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Stagger siblings in the same parent for a tasteful cascade
          const idx = Array.from(entry.target.parentNode.children).indexOf(entry.target);
          entry.target.style.setProperty('--reveal-delay', Math.min(idx, 6) * 80 + 'ms');
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ---------- Hero canvas ----------
  // A layered ocean wave that doubles as an electrical signal —
  // multiple sine waves with traveling crests and a glowing leading edge.
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || reduceMotion) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = 0, height = 0;
  let rafId = 0;
  let t0 = performance.now();

  const layers = [
    { amp: 28, freq: 0.0036, speed: 0.00035, yFrac: 0.55, color: 'rgba(76, 201, 240, 0.55)', width: 1.2, glow: 16 },
    { amp: 38, freq: 0.0028, speed: 0.00026, yFrac: 0.62, color: 'rgba(76, 201, 240, 0.32)', width: 1.0, glow: 10 },
    { amp: 50, freq: 0.0019, speed: 0.00018, yFrac: 0.70, color: 'rgba(127, 219, 255, 0.18)', width: 0.9, glow: 6 },
    { amp: 64, freq: 0.0014, speed: 0.00012, yFrac: 0.80, color: 'rgba(216, 176, 106, 0.14)', width: 0.8, glow: 4 },
  ];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawWave(layer, time) {
    const { amp, freq, speed, yFrac, color, width: lineWidth, glow } = layer;
    const yBase = height * yFrac;
    const phase = time * speed;
    const step = 4;

    ctx.beginPath();
    for (let x = 0; x <= width; x += step) {
      // Composite of two sine waves for a more organic, less mechanical line
      const y = yBase
        + Math.sin(x * freq + phase) * amp
        + Math.sin(x * freq * 2.3 + phase * 1.4) * amp * 0.25;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.shadowBlur = glow;
    ctx.shadowColor = color;
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  function drawPulse(time) {
    // A traveling bright crest along the topmost wave — suggests an electrical pulse
    const layer = layers[0];
    const { amp, freq, speed, yFrac } = layer;
    const yBase = height * yFrac;
    const phase = time * speed;

    // Travel across the screen on a ~9s cycle
    const cycle = (time * 0.00012) % 1;
    const cx = cycle * (width + 200) - 100;
    const y = yBase
      + Math.sin(cx * freq + phase) * amp
      + Math.sin(cx * freq * 2.3 + phase * 1.4) * amp * 0.25;

    const grad = ctx.createRadialGradient(cx, y, 0, cx, y, 80);
    grad.addColorStop(0, 'rgba(127, 219, 255, 0.9)');
    grad.addColorStop(0.4, 'rgba(127, 219, 255, 0.25)');
    grad.addColorStop(1, 'rgba(127, 219, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, y, 80, 0, Math.PI * 2);
    ctx.fill();
  }

  function frame(now) {
    const t = now - t0;
    ctx.clearRect(0, 0, width, height);
    // Render back to front
    for (let i = layers.length - 1; i >= 0; i--) {
      drawWave(layers[i], t);
    }
    drawPulse(t);
    rafId = requestAnimationFrame(frame);
  }

  // Pause when hero out of view (saves cycles when user scrolls down)
  let running = false;
  function start() { if (!running) { running = true; rafId = requestAnimationFrame(frame); } }
  function stop()  { if (running)  { running = false; cancelAnimationFrame(rafId); } }

  const heroEl = document.querySelector('.hero');
  if (heroEl && 'IntersectionObserver' in window) {
    const heroIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting ? start() : stop());
    }, { threshold: 0.05 });
    heroIo.observe(heroEl);
  } else {
    start();
  }

  window.addEventListener('resize', () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    resize();
  });

  resize();
})();
