/**
 * Пиксельный след за курсором: квадраты по сетке, цвета палитры чередуются,
 * к концу жизни квадрат уменьшается ступенями. По клику - маленький пиксельный всплеск.
 */
const CELL = 12; // размер «пикселя» в CSS-пикселях
const LIFE = 260; // мс
const COLORS = ['#b9f45a', '#ff4fa6', '#ffe94d', '#69c3f0'];

interface Cell { x: number; y: number; born: number; color: string }
interface Shard { x: number; y: number; vx: number; vy: number; born: number; color: string }

export function startTrail(): void {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'fixed', inset: '0', width: '100%', height: '100%', zIndex: '200', pointerEvents: 'none',
  });
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d')!;
  let dpr = 1;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(innerHeight * dpr);
  };
  resize();
  addEventListener('resize', resize);

  const cells = new Map<string, Cell>();
  const shards: Shard[] = [];
  let lastX = -1, lastY = -1, counter = 0, raf = 0;

  const push = (cx: number, cy: number, now: number) => {
    const key = cx + ',' + cy;
    const existing = cells.get(key);
    if (existing) { existing.born = now; return; }
    cells.set(key, { x: cx, y: cy, born: now, color: COLORS[Math.floor(counter / 3) % COLORS.length] });
    counter++;
    // изредка искра рядом, чтобы след выглядел живее
    if (Math.random() < 0.12) {
      const nx = cx + (Math.random() < 0.5 ? -1 : 1), ny = cy + (Math.random() < 0.5 ? -1 : 1);
      const nk = nx + ',' + ny;
      if (!cells.has(nk)) cells.set(nk, { x: nx, y: ny, born: now + 120, color: '#f3f0e6' });
    }
  };

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const now = performance.now();
    const cx = Math.floor(e.clientX / CELL), cy = Math.floor(e.clientY / CELL);
    if (cx === lastX && cy === lastY) return;
    if (lastX < 0) { push(cx, cy, now); }
    else {
      // линия между прошлой и текущей ячейкой, чтобы не было дыр при быстром движении
      let x = lastX, y = lastY;
      const dx = Math.abs(cx - x), dy = Math.abs(cy - y);
      const sx = x < cx ? 1 : -1, sy = y < cy ? 1 : -1;
      let err = dx - dy;
      for (let i = 0; i < 80; i++) {
        push(x, y, now);
        if (x === cx && y === cy) break;
        const e2 = 2 * err;
        if (e2 > -dy) { err -= dy; x += sx; }
        if (e2 < dx) { err += dx; y += sy; }
      }
    }
    lastX = cx; lastY = cy;
    if (!raf) raf = requestAnimationFrame(frame);
  }, { passive: true });

  addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    const now = performance.now();
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + Math.random() * 0.3;
      const sp = 0.1 + Math.random() * 0.12;
      shards.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, born: now, color: COLORS[i % COLORS.length] });
    }
    if (!raf) raf = requestAnimationFrame(frame);
  }, { passive: true });

  const draw = (x: number, y: number, size: number, color: string) => {
    const s = Math.max(1, Math.round(size * dpr));
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x * dpr), Math.round(y * dpr), s, s);
  };

  function frame(now: number) {
    raf = 0;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const [key, c] of cells) {
      const age = now - c.born;
      if (age < 0) continue;
      if (age > LIFE) { cells.delete(key); continue; }
      const f = age / LIFE;
      // ступени: 12 -> 9 -> 6 -> 3, квадрат остаётся по центру ячейки
      const size = f < 0.25 ? CELL : f < 0.5 ? 9 : f < 0.75 ? 6 : 3;
      const off = (CELL - size) / 2;
      draw(c.x * CELL + off, c.y * CELL + off, size, c.color);
    }

    for (let i = shards.length - 1; i >= 0; i--) {
      const s = shards[i];
      const age = now - s.born;
      if (age > 520) { shards.splice(i, 1); continue; }
      const x = s.x + s.vx * age, y = s.y + s.vy * age + age * age * 0.0003;
      const size = age < 180 ? 8 : age < 360 ? 6 : 4;
      draw(Math.round(x / 4) * 4, Math.round(y / 4) * 4, size, s.color);
    }

    if (cells.size || shards.length) raf = requestAnimationFrame(frame);
  }
}
