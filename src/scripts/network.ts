/**
 * Живая сеть узлов для hero: дрейфующие узлы, связи по близости,
 * световые пакеты, реакция на курсор и «вспышка» при включении.
 */
interface Node { x: number; y: number; vx: number; vy: number; glow: number }
interface Packet { a: number; b: number; t: number; speed: number }

export interface Network {
  setEnergy(target: number): void;
  burst(): void;
  destroy(): void;
}

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function accentRgb(): [number, number, number] {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim();
  const p = raw.split(/\s+/).map(Number);
  return p.length === 3 && p.every((n) => !Number.isNaN(n)) ? [p[0], p[1], p[2]] : [186, 249, 85];
}

export function createNetwork(canvas: HTMLCanvasElement, origin: () => { x: number; y: number }): Network {
  const ctx = canvas.getContext('2d')!;
  let w = 0, h = 0, dpr = 1;
  let nodes: Node[] = [];
  let packets: Packet[] = [];
  let links: [number, number, number][] = [];
  let energy = 0.25, target = 0.25;
  let rgb = accentRgb();
  let mx = -9999, my = -9999;
  let ring = -1; // радиус вспышки, <0 — нет
  let raf = 0, visible = true, last = performance.now();
  let linkDist = 150;

  const themeObserver = new MutationObserver(() => (rgb = accentRgb()));
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const mobile = w < 700;
    linkDist = mobile ? 110 : Math.min(170, w / 8);
    const count = Math.round(Math.min(120, (w * h) / (mobile ? 9000 : 14000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, glow: 0,
    }));
    packets = [];
  }

  function step(dt: number) {
    energy += (target - energy) * Math.min(1, dt * 2.2);

    for (const n of nodes) {
      n.x += n.vx * dt * 60 * (0.6 + energy);
      n.y += n.vy * dt * 60 * (0.6 + energy);
      if (n.x < -20) n.x = w + 20; else if (n.x > w + 20) n.x = -20;
      if (n.y < -20) n.y = h + 20; else if (n.y > h + 20) n.y = -20;
      // курсор мягко притягивает узлы
      const dx = mx - n.x, dy = my - n.y, d2 = dx * dx + dy * dy;
      if (d2 < 22000) { const f = (1 - d2 / 22000) * 0.02 * dt * 60; n.x += dx * f; n.y += dy * f; }
      n.glow *= Math.pow(0.04, dt);
    }

    // связи
    links = [];
    const ld2 = linkDist * linkDist;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y, d2 = dx * dx + dy * dy;
        if (d2 < ld2) links.push([i, j, 1 - d2 / ld2]);
      }
    }

    // вспышка
    if (ring >= 0) {
      const o = origin();
      ring += dt * Math.max(w, h) * 0.9;
      for (const n of nodes) {
        const d = Math.hypot(n.x - o.x, n.y - o.y);
        if (Math.abs(d - ring) < 60) n.glow = 1;
      }
      if (ring > Math.hypot(w, h)) ring = -1;
    }

    // пакеты
    const rate = (0.4 + energy * 7) * dt;
    if (links.length && Math.random() < rate) {
      const [a, b] = links[(Math.random() * links.length) | 0];
      packets.push(Math.random() < 0.5 ? { a, b, t: 0, speed: 0.5 + Math.random() * 0.8 } : { a: b, b: a, t: 0, speed: 0.5 + Math.random() * 0.8 });
    }
    for (const p of packets) p.t += dt * p.speed * (0.8 + energy * 1.4);
    packets = packets.filter((p) => p.t < 1 && nodes[p.a] && nodes[p.b]);
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const [r, g, b] = rgb;
    const base = 0.05 + energy * 0.2;

    ctx.lineWidth = 1;
    for (const [i, j, k] of links) {
      const boost = Math.max(nodes[i].glow, nodes[j].glow);
      ctx.strokeStyle = `rgba(${r},${g},${b},${(base * k + boost * 0.35 * k).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(nodes[i].x, nodes[i].y);
      ctx.lineTo(nodes[j].x, nodes[j].y);
      ctx.stroke();
    }

    // линии от курсора
    if (mx > -999) {
      for (const n of nodes) {
        const d = Math.hypot(n.x - mx, n.y - my);
        if (d < 170) {
          ctx.strokeStyle = `rgba(${r},${g},${b},${((1 - d / 170) * 0.45).toFixed(3)})`;
          ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(n.x, n.y); ctx.stroke();
        }
      }
    }

    for (const n of nodes) {
      const a = 0.25 + energy * 0.35 + n.glow * 0.5;
      ctx.fillStyle = `rgba(${r},${g},${b},${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 1.4 + n.glow * 2.2, 0, 6.2832);
      ctx.fill();
    }

    // пакеты — светящиеся точки с хвостом
    for (const p of packets) {
      const A = nodes[p.a], B = nodes[p.b];
      const x = A.x + (B.x - A.x) * p.t, y = A.y + (B.y - A.y) * p.t;
      const tx = A.x + (B.x - A.x) * Math.max(0, p.t - 0.18), ty = A.y + (B.y - A.y) * Math.max(0, p.t - 0.18);
      const grad = ctx.createLinearGradient(tx, ty, x, y);
      grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0.95)`);
      ctx.strokeStyle = grad; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = `rgba(${r},${g},${b},1)`;
      ctx.shadowColor = `rgb(${r},${g},${b})`; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(x, y, 2, 0, 6.2832); ctx.fill();
      ctx.shadowBlur = 0;
    }

    if (ring >= 0) {
      const o = origin();
      ctx.strokeStyle = `rgba(${r},${g},${b},${Math.max(0, 0.5 - ring / Math.hypot(w, h) / 1.6).toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(o.x, o.y, ring, 0, 6.2832); ctx.stroke();
    }
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    if (!visible) { last = now; return; }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    step(dt);
    draw();
  }

  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    mx = e.clientX - r.left; my = e.clientY - r.top;
  };
  const onLeave = () => { mx = my = -9999; };
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(canvas);
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  resize();
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerleave', onLeave);

  if (reduced()) {
    // статичный кадр без анимации
    links = [];
    const ld2 = linkDist * linkDist;
    for (let i = 0; i < nodes.length; i++)
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y, d2 = dx * dx + dy * dy;
        if (d2 < ld2) links.push([i, j, 1 - d2 / ld2]);
      }
    draw();
  } else {
    raf = requestAnimationFrame(frame);
  }

  return {
    setEnergy: (v) => (target = v),
    burst: () => (ring = 0),
    destroy() {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect(); themeObserver.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    },
  };
}
