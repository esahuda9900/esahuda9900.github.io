/* Esahuda Kinetic Motion Engine v2.9: Living Network + Bold Ghost Comet Mouse Trail + Click Ripples + 3D Tilt */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const bgCanvas = document.getElementById('bgParticleCanvas');
  const fgCanvas = document.getElementById('cometCanvas');
  if (!bgCanvas || !fgCanvas) return;

  const bgCtx = bgCanvas.getContext('2d');
  const fgCtx = fgCanvas.getContext('2d');
  if (!bgCtx || !fgCtx) return;

  let w = 0, h = 0, dpr = 1;

  // 1. Living Background Particle & Filament Network (always active every second)
  const nodes = [];
  const NODE_COUNT = 38;

  function seedNodes() {
    nodes.length = 0;
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.85,
        vy: (Math.random() - 0.5) * 0.85,
        r: 2.2 + Math.random() * 2.8,
        phase: Math.random() * Math.PI * 2,
        isAmber: i % 5 === 0
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    bgCanvas.width = Math.floor(w * dpr);
    bgCanvas.height = Math.floor(h * dpr);
    fgCanvas.width = Math.floor(w * dpr);
    fgCanvas.height = Math.floor(h * dpr);
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (nodes.length === 0) seedNodes();
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // 2. Ghost Comet Mouse Trail + Sparks + Click Ripples (works on Mouse, Trackpad & Touch!)
  const TRAIL_LEN = 24;
  const trail = [];
  const sparks = [];
  const ripples = [];

  let mouseX = -999, mouseY = -999;
  let smoothX = -999, smoothY = -999;
  let prevX = -999, prevY = -999;
  let pointerActive = false;
  let hoveringInteractive = false;
  let lastMoveTs = 0;
  let trailAlpha = 0;

  for (let i = 0; i < TRAIL_LEN; i++) {
    trail.push({ x: -999, y: -999 });
  }

  function onPointerMove(x, y, target) {
    mouseX = x;
    mouseY = y;
    if (!pointerActive) {
      smoothX = x;
      smoothY = y;
      prevX = x;
      prevY = y;
      for (let i = 0; i < TRAIL_LEN; i++) {
        trail[i].x = x;
        trail[i].y = y;
      }
    }
    pointerActive = true;
    lastMoveTs = performance.now();

    if (target && target.closest) {
      hoveringInteractive = Boolean(target.closest('a, button, input, summary, [role="button"]'));
    }

    // Spawn trailing ghost echo sparks when cursor moves
    const speed = Math.hypot(x - prevX, y - prevY);
    if (speed > 3 && sparks.length < 70) {
      const count = speed > 18 ? 2 : 1;
      for (let k = 0; k < count; k++) {
        sparks.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 1.1 - (x - prevX) * 0.04,
          vy: (Math.random() - 0.5) * 1.1 - (y - prevY) * 0.04,
          r: 2.2 + Math.random() * 3.0,
          life: 1,
          decay: 0.028 + Math.random() * 0.02,
          isAmber: Math.random() < 0.22
        });
      }
    }
    prevX = x;
    prevY = y;
  }

  window.addEventListener('pointermove', function (e) {
    onPointerMove(e.clientX, e.clientY, e.target);
  }, { passive: true });

  window.addEventListener('mousemove', function (e) {
    onPointerMove(e.clientX, e.clientY, e.target);
  }, { passive: true });

  window.addEventListener('touchmove', function (e) {
    if (e.touches && e.touches[0]) {
      onPointerMove(e.touches[0].clientX, e.touches[0].clientY, e.target);
    }
  }, { passive: true });

  window.addEventListener('pointerdown', function (e) {
    ripples.push({ x: e.clientX, y: e.clientY, r: 6, maxR: 64, life: 1 });
    for (let k = 0; k < 8; k++) {
      const ang = (Math.PI * 2 * k) / 8 + Math.random() * 0.3;
      const spd = 1.6 + Math.random() * 2.2;
      sparks.push({
        x: e.clientX,
        y: e.clientY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 2.6 + Math.random() * 2.0,
        life: 1,
        decay: 0.032,
        isAmber: k % 3 === 0
      });
    }
  }, { passive: true });

  window.addEventListener('mouseleave', function () {
    pointerActive = false;
  });

  // 3. Tactile 3D Micro-Tilt on Editorial Bento Cards
  document.querySelectorAll('.editorial-card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      const rotY = (relX * 5.5).toFixed(2);
      const rotX = (-relY * 5.5).toFixed(2);
      card.style.transform = 'perspective(900px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateY(-5px)';
    }, { passive: true });
    card.addEventListener('pointerleave', function () {
      card.style.transform = '';
    });
  });

  let rafId = 0;
  function tick(now) {
    // --- LAYER A: Living Background Network ---
    bgCtx.clearRect(0, 0, w, h);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < -12) n.x = w + 12;
      if (n.x > w + 12) n.x = -12;
      if (n.y < -12) n.y = h + 12;
      if (n.y > h + 12) n.y = -12;

      if (pointerActive && smoothX > -500) {
        const dx = n.x - smoothX;
        const dy = n.y - smoothY;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 160) {
          const push = (1 - dist / 160) * 1.8;
          n.x += (dx / dist) * push;
          n.y += (dy / dist) * push;
        }
      }

      const pulse = 0.5 + 0.5 * Math.sin(now * 0.0032 + n.phase);
      bgCtx.beginPath();
      bgCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      bgCtx.fillStyle = n.isAmber
        ? 'rgba(245, 158, 11, ' + (0.28 + pulse * 0.34).toFixed(3) + ')'
        : 'rgba(5, 150, 105, ' + (0.28 + pulse * 0.38).toFixed(3) + ')';
      bgCtx.fill();
    }

    bgCtx.lineWidth = 1.05;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const d = Math.hypot(dx, dy);
        if (d < 155) {
          const a = (1 - d / 155) * 0.24;
          bgCtx.strokeStyle = 'rgba(5, 150, 105, ' + a.toFixed(3) + ')';
          bgCtx.beginPath();
          bgCtx.moveTo(nodes[i].x, nodes[i].y);
          bgCtx.lineTo(nodes[j].x, nodes[j].y);
          bgCtx.stroke();
        }
      }
    }

    // --- LAYER B: Top-Layer Ghost Comet Mouse Trail + Sparks + Ripples ---
    fgCtx.clearRect(0, 0, w, h);

    // Update & draw click ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += (rp.maxR - rp.r) * 0.14;
      rp.life -= 0.04;
      if (rp.life <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      fgCtx.beginPath();
      fgCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      fgCtx.lineWidth = 2.2 * rp.life;
      fgCtx.strokeStyle = 'rgba(16, 185, 129, ' + (rp.life * 0.65).toFixed(3) + ')';
      fgCtx.stroke();
    }

    // Update & draw trailing comet sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vx *= 0.96;
      s.vy *= 0.96;
      s.life -= s.decay;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      fgCtx.beginPath();
      fgCtx.arc(s.x, s.y, Math.max(0.6, s.r * s.life), 0, Math.PI * 2);
      fgCtx.fillStyle = s.isAmber
        ? 'rgba(245, 158, 11, ' + (s.life * 0.72).toFixed(3) + ')'
        : 'rgba(16, 185, 129, ' + (s.life * 0.78).toFixed(3) + ')';
      fgCtx.fill();
    }

    if (pointerActive) {
      const idleMs = now - lastMoveTs;
      const targetAlpha = idleMs < 1400 ? 1 : Math.max(0.25, 1 - (idleMs - 1400) / 900);
      trailAlpha += (targetAlpha - trailAlpha) * 0.16;

      smoothX += (mouseX - smoothX) * 0.34;
      smoothY += (mouseY - smoothY) * 0.34;

      trail[0].x = smoothX;
      trail[0].y = smoothY;
      for (let i = 1; i < TRAIL_LEN; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.38;
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.38;
      }

      // Soft emerald halo around cursor
      const halo = fgCtx.createRadialGradient(smoothX, smoothY, 2, smoothX, smoothY, 120);
      halo.addColorStop(0, 'rgba(16, 185, 129, ' + (0.24 * trailAlpha).toFixed(3) + ')');
      halo.addColorStop(0.5, 'rgba(52, 211, 153, ' + (0.10 * trailAlpha).toFixed(3) + ')');
      halo.addColorStop(1, 'rgba(16, 185, 129, 0)');
      fgCtx.fillStyle = halo;
      fgCtx.beginPath();
      fgCtx.arc(smoothX, smoothY, 120, 0, Math.PI * 2);
      fgCtx.fill();

      // Outer luminous comet shadow ribbon
      for (let i = 1; i < TRAIL_LEN; i++) {
        const p0 = trail[i - 1];
        const p1 = trail[i];
        const ratio = 1 - i / TRAIL_LEN;
        fgCtx.beginPath();
        fgCtx.moveTo(p0.x, p0.y);
        fgCtx.lineTo(p1.x, p1.y);
        fgCtx.lineCap = 'round';
        fgCtx.lineWidth = Math.max(2, ratio * 22);
        fgCtx.strokeStyle = 'rgba(52, 211, 153, ' + (ratio * ratio * 0.32 * trailAlpha).toFixed(3) + ')';
        fgCtx.stroke();
      }

      // Inner crisp emerald comet core ribbon
      for (let i = 1; i < TRAIL_LEN; i++) {
        const p0 = trail[i - 1];
        const p1 = trail[i];
        const ratio = 1 - i / TRAIL_LEN;
        fgCtx.beginPath();
        fgCtx.moveTo(p0.x, p0.y);
        fgCtx.lineTo(p1.x, p1.y);
        fgCtx.lineCap = 'round';
        fgCtx.lineWidth = Math.max(1.2, ratio * 8.5);
        fgCtx.strokeStyle = 'rgba(5, 150, 105, ' + (ratio * 0.82 * trailAlpha).toFixed(3) + ')';
        fgCtx.stroke();
      }

      // Outer tracking ring (expands when hovering buttons/links)
      const ringR = hoveringInteractive ? 19 : 12;
      fgCtx.beginPath();
      fgCtx.arc(smoothX, smoothY, ringR, 0, Math.PI * 2);
      fgCtx.lineWidth = hoveringInteractive ? 2 : 1.5;
      fgCtx.strokeStyle = 'rgba(5, 150, 105, ' + (0.72 * trailAlpha).toFixed(3) + ')';
      fgCtx.stroke();

      // Crisp glowing cursor core dot
      fgCtx.beginPath();
      fgCtx.arc(smoothX, smoothY, 4.5, 0, Math.PI * 2);
      fgCtx.fillStyle = 'rgba(4, 120, 87, ' + (0.95 * trailAlpha).toFixed(3) + ')';
      fgCtx.fill();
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
