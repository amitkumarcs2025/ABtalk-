// ---------- Scroll reveal ----------
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || !els.length) {
    els.forEach(el => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => io.observe(el));
}

// ---------- 3D pointer tilt for hero card ----------
function initTilt() {
  const card = document.querySelector('[data-tilt]');
  if (!card) return;
  const scene = card.closest('.stack-scene') || card;
  const maxTilt = 10;

  function apply(x, y, rect) {
    const px = (x - rect.left) / rect.width;
    const py = (y - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;
    card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  }

  scene.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    apply(e.clientX, e.clientY, rect);
  });
  scene.addEventListener('pointerleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });

  // gentle ambient auto-tilt on mobile (no pointer) so the 3D reads even without touch
  if (window.matchMedia('(hover: none)').matches) {
    let t = 0;
    setInterval(() => {
      t += 0.015;
      const rx = Math.sin(t) * 4;
      const ry = Math.cos(t * 0.7) * 6;
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    }, 50);
  }
}

// ---------- count-up numbers ----------
function initCountUp() {
  const els = document.querySelectorAll('[data-count]');
  els.forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    if (isNaN(target)) return;
    let cur = 0;
    const steps = 24;
    const inc = target / steps;
    const timer = setInterval(() => {
      cur += inc;
      if (cur >= target) { cur = target; clearInterval(timer); }
      el.textContent = Math.round(cur);
    }, 28);
  });
}

// ---------- day tile tap-to-flip on touch devices ----------
function initTileFlip() {
  document.querySelectorAll('.day-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      document.querySelectorAll('.day-tile.flipped').forEach(t => { if (t !== tile) t.classList.remove('flipped'); });
      tile.classList.toggle('flipped');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initTilt();
  initCountUp();
  initTileFlip();
});
