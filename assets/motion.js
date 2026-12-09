/* Esahuda Interactive Motion Engine v2.8 (60fps Canvas Comet Trail + Living Nodes + 3D Tilt) */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.getElementById('motionCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  let w = 0, h = 0, dpr = 1;

  // Ambient floating editorial nodes (always moving every second on desktop & mobile)
  const nodes = [];
  const NODE_COUNT = isFinePointer ? 26 : 14;

  function seedNodes() {
    nodes.length = 0;
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: 1.8 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        hue: i % 4 === 0 ? '245, 158, 11' : '16, 185, 129'
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (nodes.length === 0) seedNodes();
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Ghost Comet Mouse Trail state (16 smooth spring-lerp points)
  const TRAIL_LEN = 16;
  const trail = [];
  let mouseX = -999, mouseY = -999;
  let smoothX = -999, smoothY = -999;
  let pointerActive = false;
  let lastMoveTs = 0;
  let trailAlpha = 0;

  for (let i = 0; i < TRAIL_LEN; i++) {
    trail.push({ x: -999, y: -999 });
  }

  if (isFinePointer) {
    window.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!pointerActive) {
        smoothX = mouseX;
        smoothY = mouseY;
        for (let i = 0; i < TRAIL_LEN; i++) {
          trail[i].x = mouseX;
          trail[i].y = mouseY;
        }
      }
      pointerActive = true;
      lastMoveTs = performance.now();
    }, { passive: true });

    window.addEventListener('mouseleave', function () {
      pointerActive = false;
    });
  }

  // 3D Micro-Tilt on Editorial Bento Cards (desktop only)
  if (isFinePointer) {
    const cards = document.querySelectorAll('.editorial-card');
    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        const rotY = (relX * 4.5).toFixed(2);
        const rotX = (-relY * 4.5).toFixed(2);
        card.style.transform = 'perspective(900px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateY(-4px)';
      }, { passive: true });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  let rafId = 0;
  function tick(now) {
    ctx.clearRect(0, 0, w, h);

    // 1. Update & draw ambient living nodes (smooth motion every second)
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < -10) n.x = w + 10;
      if (n.x > w + 10) n.x = -10;
      if (n.y < -10) n.y = h + 10;
      if (n.y > h + 10) n.y = -10;

      // Subtle magnetic repulsion near cursor
      if (pointerActive && smoothX > -500) {
        const dx = n.x - smoothX;
        const dy = n.y - smoothY;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 130) {
          const push = (1 - dist / 130) * 1.1;
          n.x += (dx / dist) * push;
          n.y += (dy / dist) * push;
        }
      }

      const pulse = 0.35 + 0.35 * Math.sin(now * 0.0024 + n.phase);
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + n.hue + ', ' + (pulse * 0.55).toFixed(3) + ')';
      ctx.fill();
    }

    // Subtle connecting filaments between nearby nodes
    ctx.lineWidth = 0.8;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const d = Math.hypot(dx, dy);
        if (d < 135) {
          const a = (1 - d / 135) * 0.12;
          ctx.strokeStyle = 'rgba(5, 150, 105, ' + a.toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    // 2. Ghost Comet Mouse Trail + Radial Mint Spotlight (desktop)
    if (isFinePointer && pointerActive) {
      const idleMs = now - lastMoveTs;
      const targetAlpha = idleMs < 900 ? 1 : Math.max(0, 1 - (idleMs - 900) / 700);
      trailAlpha += (targetAlpha - trailAlpha) * 0.14;

      smoothX += (mouseX - smoothX) * 0.32;
      smoothY += (mouseY - smoothY) * 0.32;

      trail[0].x = smoothX;
      trail[0].y = smoothY;
      for (let i = 1; i < TRAIL_LEN; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.42;
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.42;
      }

      if (trailAlpha > 0.01) {
        // Radial mint spotlight glow around cursor
        const spot = ctx.createRadialGradient(smoothX, smoothY, 4, smoothX, smoothY, 155);
        spot.addColorStop(0, 'rgba(16, 185, 129, ' + (0.14 * trailAlpha).toFixed(3) + ')');
        spot.addColorStop(0.55, 'rgba(167, 243, 208, ' + (0.06 * trailAlpha).toFixed(3) + ')');
        spot.addColorStop(1, 'rgba(16, 185, 129, 0)');
        ctx.fillStyle = spot;
        ctx.beginPath();
        ctx.arc(smoothX, smoothY, 155, 0, Math.PI * 2);
        ctx.fill();

        // Smooth tapered comet tail ribbon
        for (let i = 1; i < TRAIL_LEN; i++) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          const ratio = 1 - i / TRAIL_LEN;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineCap = 'round';
          ctx.lineWidth = Math.max(1.2, ratio * 12);
          ctx.strokeStyle = 'rgba(16, 185, 129, ' + (ratio * ratio * 0.34 * trailAlpha).toFixed(3) + ')';
          ctx.stroke();
        }

        // Crisp glowing head dot
        ctx.beginPath();
        ctx.arc(smoothX, smoothY, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(5, 150, 105, ' + (0.72 * trailAlpha).toFixed(3) + ')';
        ctx.fill();
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      rafId = requestAnimationFrame(tick);
    }
  });

  rafId = requestAnimationFrame(tick);
})();
