/**
 * Hiệu ứng Pháo hoa & Confetti chúc mừng trên HTML5 Canvas
 */
(function (global) {
  let animId = null;
  let particles = [];

  const COLORS = [
    '#4f46e5', '#06b6d4', '#10b981', '#f59e0b',
    '#ec4899', '#ef4444', '#8b5cf6', '#fde047',
  ];

  function createBurst(x, y, count) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 3 + Math.random() * 7;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 4 + Math.random() * 5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: 1,
        decay: 0.012 + Math.random() * 0.012,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 10,
        isCircle: Math.random() > 0.5,
      });
    }
  }

  function animate() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter((p) => p.alpha > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14; // gravity
      p.vx *= 0.985; // air drag
      p.alpha -= p.decay;
      p.rotation += p.rotSpeed;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      if (p.isCircle) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      animId = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      animId = null;
    }
  }

  global.launchFireworks = function () {
    const w = window.innerWidth;
    const h = window.innerHeight;
    createBurst(w * 0.5, h * 0.38, 65);
    setTimeout(() => createBurst(w * 0.25, h * 0.32, 45), 220);
    setTimeout(() => createBurst(w * 0.75, h * 0.32, 45), 420);

    if (!animId) {
      animate();
    }
  };
})(window);

