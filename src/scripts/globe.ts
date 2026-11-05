/**
 * Пиксельный земной шар: вращается, на нём серверы (точки) и дуги с бегущими пакетами.
 * Рисуется в маленький canvas, масштабируется без сглаживания.
 */
const N = 80; // размер в «пикселях»
const R = N / 2 - 2;

const PAL = {
  deep: [32, 98, 196],
  ocean: [43, 130, 214],
  shallow: [76, 194, 232],
  sand: [236, 226, 170],
  grass: [76, 184, 63],
  forest: [43, 138, 52],
  hill: [28, 102, 46],
  cloud: [250, 250, 245],
  rim: [245, 230, 176],
  night: [10, 18, 40],
} as const;

function hash3(x: number, y: number, z: number): number {
  let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}
const smooth = (t: number) => t * t * (3 - 2 * t);
function vnoise(x: number, y: number, z: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = smooth(x - xi), yf = smooth(y - yi), zf = smooth(z - zi);
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  return l(
    l(l(hash3(xi, yi, zi), hash3(xi + 1, yi, zi), xf), l(hash3(xi, yi + 1, zi), hash3(xi + 1, yi + 1, zi), xf), yf),
    l(l(hash3(xi, yi, zi + 1), hash3(xi + 1, yi, zi + 1), xf), l(hash3(xi, yi + 1, zi + 1), hash3(xi + 1, yi + 1, zi + 1), xf), yf),
    zf,
  );
}
function fbm(x: number, y: number, z: number): number {
  return vnoise(x, y, z) * 0.55 + vnoise(x * 2.1, y * 2.1, z * 2.1) * 0.3 + vnoise(x * 4.3, y * 4.3, z * 4.3) * 0.15;
}

// серверы: широта, долгота (градусы)
const NODES: [number, number][] = [
  [52, 13], [60, 25], [40, -74], [35, 139], [-23, -46], [1, 103], [48, -122], [-34, 18],
];
const ROUTE: [number, number][] = [[0, 1], [1, 3], [3, 5], [0, 2], [2, 6], [2, 4], [0, 7]];

const rad = (d: number) => (d * Math.PI) / 180;
function toVec(lat: number, lon: number): [number, number, number] {
  const la = rad(lat), lo = rad(lon);
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
}

export function startGlobe(canvas: HTMLCanvasElement, reduced: boolean): () => void {
  canvas.width = N;
  canvas.height = N;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(N, N);
  const data = img.data;

  // нормали пикселей диска
  const px: { i: number; nx: number; ny: number; nz: number; edge: boolean }[] = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const dx = (x + 0.5 - N / 2) / R, dy = -(y + 0.5 - N / 2) / R;
      const d2 = dx * dx + dy * dy;
      if (d2 > 1) continue;
      px.push({ i: (y * N + x) * 4, nx: dx, ny: dy, nz: Math.sqrt(1 - d2), edge: d2 > 0.93 });
    }
  }

  const arcs = ROUTE.map(([a, b]) => {
    const va = toVec(...NODES[a]), vb = toVec(...NODES[b]);
    const dot = Math.max(-1, Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
    return { va, vb, om: Math.acos(dot) };
  });

  let rot = 0;
  let last = performance.now();
  let raf = 0;
  let visible = true;

  function setPix(x: number, y: number, c: readonly number[]) {
    if (x < 0 || y < 0 || x >= N || y >= N) return;
    const i = (y * N + x) * 4;
    data[i] = c[0]; data[i + 1] = c[1]; data[i + 2] = c[2]; data[i + 3] = 255;
  }

  function project(v: [number, number, number], cr: number, sr: number): [number, number, number] {
    // поворот вокруг оси Y
    const x = v[0] * cr + v[2] * sr;
    const z = -v[0] * sr + v[2] * cr;
    return [x, v[1], z];
  }

  function frame(t: number) {
    const cr = Math.cos(rot), sr = Math.sin(rot);
    data.fill(0);
    for (const p of px) {
      // обратный поворот: нормаль экрана -> координаты на сфере
      const x = p.nx * cr - p.nz * sr;
      const z = p.nx * sr + p.nz * cr;
      const y = p.ny;
      const h = fbm(x * 2.4 + 5, y * 2.4 + 5, z * 2.4 + 5);
      const cl = fbm(x * 3.1 + 40, y * 3.1 + 12, z * 3.1 + 77);
      let c: readonly number[];
      if (h < 0.4) c = PAL.deep;
      else if (h < 0.5) c = PAL.ocean;
      else if (h < 0.54) c = PAL.shallow;
      else if (h < 0.57) c = PAL.sand;
      else if (h < 0.64) c = PAL.grass;
      else if (h < 0.72) c = PAL.forest;
      else c = PAL.hill;
      if (cl > 0.6) c = PAL.cloud;
      // свет слева сверху, три ступени
      const light = p.nx * -0.45 + p.ny * 0.5 + p.nz * 0.75;
      const k = light > 0.45 ? 1 : light > 0.1 ? 0.78 : 0.55;
      if (p.edge) c = PAL.rim;
      data[p.i] = c[0] * k; data[p.i + 1] = c[1] * k; data[p.i + 2] = c[2] * k; data[p.i + 3] = 255;
    }

    // дуги и пакеты
    const time = t / 1000;
    arcs.forEach((a, idx) => {
      const steps = 46;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        if (a.om < 1e-3) continue;
        const sa = Math.sin((1 - u) * a.om) / Math.sin(a.om), sb = Math.sin(u * a.om) / Math.sin(a.om);
        const lift = 1 + 0.22 * Math.sin(Math.PI * u);
        const v: [number, number, number] = [
          (a.va[0] * sa + a.vb[0] * sb) * lift,
          (a.va[1] * sa + a.vb[1] * sb) * lift,
          (a.va[2] * sa + a.vb[2] * sb) * lift,
        ];
        const [rx, ry, rz] = project(v, cr, sr);
        if (rz < 0.05) continue;
        const sx = Math.round(N / 2 + rx * R), sy = Math.round(N / 2 - ry * R);
        if (s % 3 === 0) setPix(sx, sy, [186, 249, 85]);
        // пакет
        const head = ((time * 0.35 + idx * 0.23) % 1);
        if (Math.abs(u - head) < 0.012) {
          setPix(sx, sy, [255, 255, 255]);
          setPix(sx + 1, sy, [255, 255, 255]);
          setPix(sx, sy + 1, [186, 249, 85]);
          setPix(sx + 1, sy + 1, [186, 249, 85]);
        }
      }
    });

    // узлы
    NODES.forEach((n, i) => {
      const [rx, ry, rz] = project(toVec(n[0], n[1]), cr, sr);
      if (rz < 0.1) return;
      const sx = Math.round(N / 2 + rx * R), sy = Math.round(N / 2 - ry * R);
      const blink = Math.floor(time * 1.5 + i) % 2 === 0;
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) setPix(sx + dx, sy + dy, [11, 11, 11]);
      for (let dx = 0; dx < 2; dx++) for (let dy = 0; dy < 2; dy++) setPix(sx + dx - 0, sy + dy - 0, blink ? [255, 255, 255] : [186, 249, 85]);
    });

    ctx.putImageData(img, 0, 0);
  }

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (!visible) { last = now; return; }
    if (now - last < 55) return; // ~18 кадров/с: ретро-ощущение
    rot += (now - last) / 1000 * 0.18;
    last = now;
    frame(now);
  };

  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(canvas);

  if (reduced) frame(0);
  else raf = requestAnimationFrame(loop);

  return () => { cancelAnimationFrame(raf); io.disconnect(); };
}
