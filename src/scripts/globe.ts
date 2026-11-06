/**
 * Пиксельный земной шар с трафиком.
 * На шаре три вида узлов: ВЫ, СЕРВЕР, САЙТ. Между ними поднимаются дуги-вспышки
 * (как протуберанцы на Солнце): толстые, вложенные друг в друга, с бегущими пакетами.
 * Шар вращается, дуги и подписи вращаются вместе с ним.
 */
const N = 128;            // размер canvas в «пикселях»
const R = 44;             // радиус шара, остальное поле для вспышек над краем
const C = N / 2;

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
} as const;

type Rgb = readonly [number, number, number];
const LIME: Rgb = [185, 244, 90];
const YELLOW: Rgb = [255, 233, 77];
const PINK: Rgb = [255, 79, 166];
const WHITE: Rgb = [255, 255, 255];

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
const fbm = (x: number, y: number, z: number) =>
  vnoise(x, y, z) * 0.55 + vnoise(x * 2.1, y * 2.1, z * 2.1) * 0.3 + vnoise(x * 4.3, y * 4.3, z * 4.3) * 0.15;

type Kind = 'you' | 'server' | 'site';
interface Node { kind: Kind; lat: number; lon: number }

const NODES: Node[] = [
  { kind: 'you', lat: 52, lon: 13 },       // 0
  { kind: 'server', lat: 60, lon: 25 },    // 1
  { kind: 'server', lat: 40, lon: -74 },   // 2
  { kind: 'server', lat: 1, lon: 103 },    // 3
  { kind: 'site', lat: 35, lon: 139 },     // 4
  { kind: 'site', lat: -23, lon: -46 },    // 5
  { kind: 'site', lat: -34, lon: 18 },     // 6
];
// ВЫ -> СЕРВЕР -> САЙТ
const ROUTES: [number, number][] = [[0, 1], [1, 4], [0, 2], [2, 5], [0, 3], [3, 6]];

const KIND_COLOR: Record<Kind, Rgb> = { you: YELLOW, server: LIME, site: PINK };

const rad = (d: number) => (d * Math.PI) / 180;
function toVec(lat: number, lon: number): [number, number, number] {
  const la = rad(lat), lo = rad(lon);
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
}


// Текстура планеты (равнопромежуточная) считается один раз.
// В каждом кадре остаётся только поиск по таблице, поэтому вращение почти ничего не стоит.
const TW = 256, TH = 128;
const PAL_LIST: Rgb[] = [PAL.deep, PAL.ocean, PAL.shallow, PAL.sand, PAL.grass, PAL.forest, PAL.hill, PAL.cloud];
function buildTexture(): Uint8Array {
  const tex = new Uint8Array(TW * TH);
  for (let j = 0; j < TH; j++) {
    const phi = ((j + 0.5) / TH - 0.5) * Math.PI;
    const cp = Math.cos(phi), sp = Math.sin(phi);
    for (let i = 0; i < TW; i++) {
      const lam = ((i + 0.5) / TW) * Math.PI * 2;
      const x = cp * Math.sin(lam), y = sp, z = cp * Math.cos(lam);
      const h = fbm(x * 2.4 + 5, y * 2.4 + 5, z * 2.4 + 5);
      const cl = fbm(x * 3.1 + 40, y * 3.1 + 12, z * 3.1 + 77);
      let k = 6;
      if (h < 0.4) k = 0; else if (h < 0.5) k = 1; else if (h < 0.54) k = 2; else if (h < 0.57) k = 3;
      else if (h < 0.64) k = 4; else if (h < 0.72) k = 5;
      if (cl > 0.6) k = 7;
      tex[j * TW + i] = k;
    }
  }
  return tex;
}

export function startGlobe(canvas: HTMLCanvasElement, reduced: boolean): () => void {
  canvas.width = N;
  canvas.height = N;
  const ctx = canvas.getContext('2d')!;
  const tex = buildTexture();
  const img = ctx.createImageData(N, N);
  const data = img.data;

  // подписи узлов - обычный HTML поверх canvas, чтобы текст оставался чётким
  const wrap = canvas.parentElement as HTMLElement;
  const text: Record<Kind, string> = {
    you: wrap.dataset.lYou ?? 'YOU',
    server: wrap.dataset.lServer ?? 'SERVER',
    site: wrap.dataset.lSite ?? 'SITE',
  };
  const labels = NODES.map((n) => {
    const el = document.createElement('span');
    el.className = `gl gl-${n.kind}`;
    el.textContent = text[n.kind];
    el.hidden = true;
    wrap.appendChild(el);
    return el;
  });

  const px: { i: number; nx: number; ny: number; nz: number; edge: boolean; u0: number; row: number; k: number }[] = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const dx = (x + 0.5 - C) / R, dy = -(y + 0.5 - C) / R;
      const d2 = dx * dx + dy * dy;
      if (d2 > 1) continue;
      const nz = Math.sqrt(1 - d2);
      const light = dx * -0.45 + dy * 0.5 + nz * 0.75;
      px.push({
        i: (y * N + x) * 4, nx: dx, ny: dy, nz, edge: d2 > 0.93,
        u0: Math.atan2(dx, nz) / (Math.PI * 2),
        row: Math.min(TH - 1, Math.max(0, Math.floor((Math.asin(dy) / Math.PI + 0.5) * TH))),
        k: light > 0.45 ? 1 : light > 0.1 ? 0.78 : 0.55, // три ступени света, не зависит от вращения
      });
    }
  }

  const arcs = ROUTES.map(([a, b]) => {
    const va = toVec(NODES[a].lat, NODES[a].lon), vb = toVec(NODES[b].lat, NODES[b].lon);
    const dot = Math.max(-1, Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
    const om = Math.acos(dot);
    return { va, vb, om, peak: 1 + Math.min(0.36, 0.13 + 0.12 * om) };
  });

  let rot = 0.6;
  let last = performance.now();
  let raf = 0;
  let visible = true;

  const setPix = (x: number, y: number, c: Rgb) => {
    if (x < 0 || y < 0 || x >= N || y >= N) return;
    const i = (y * N + x) * 4;
    data[i] = c[0]; data[i + 1] = c[1]; data[i + 2] = c[2]; data[i + 3] = 255;
  };
  const block = (x: number, y: number, s: number, c: Rgb) => {
    for (let dx = 0; dx < s; dx++) for (let dy = 0; dy < s; dy++) setPix(x + dx, y + dy, c);
  };

  /** Видима ли точка: на передней стороне или выше края диска. */
  const project = (v: [number, number, number], cr: number, sr: number) => {
    const x = v[0] * cr + v[2] * sr;
    const z = -v[0] * sr + v[2] * cr;
    return { x, y: v[1], z, seen: z > 0 || x * x + v[1] * v[1] > 1.03 };
  };

  function frame(t: number) {
    const cr = Math.cos(rot), sr = Math.sin(rot);
    data.fill(0);

    const shift = rot / (Math.PI * 2);
    for (const p of px) {
      let u = p.u0 - shift;
      u -= Math.floor(u);
      const c = p.edge ? PAL.rim : PAL_LIST[tex[p.row * TW + ((u * TW) | 0)]];
      const k = p.k;
      data[p.i] = c[0] * k; data[p.i + 1] = c[1] * k; data[p.i + 2] = c[2] * k; data[p.i + 3] = 255;
    }

    const time = t / 1000;
    const phase = Math.floor(time * 12);

    // вспышки: три вложенные полосы разной высоты
    arcs.forEach((a, idx) => {
      if (a.om < 1e-3) return;
      const steps = Math.max(28, Math.floor(a.om * 70));
      const bands: { k: number; color: Rgb; size: number }[] = [
        { k: 1, color: YELLOW, size: 2 },
        { k: 0.78, color: LIME, size: 2 },
        { k: 0.56, color: PINK, size: 1 },
      ];
      for (const band of bands) {
        const peak = 1 + (a.peak - 1) * band.k;
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          // бегущие разрывы дают ощущение потока, внешняя полоса остаётся цельной
          if (band.color === LIME && (s + phase + idx * 3) % 7 === 6) continue;
          const sa = Math.sin((1 - u) * a.om) / Math.sin(a.om), sb = Math.sin(u * a.om) / Math.sin(a.om);
          const lift = 1 + (peak - 1) * Math.pow(Math.sin(Math.PI * u), 0.85);
          const v: [number, number, number] = [
            (a.va[0] * sa + a.vb[0] * sb) * lift,
            (a.va[1] * sa + a.vb[1] * sb) * lift,
            (a.va[2] * sa + a.vb[2] * sb) * lift,
          ];
          const pr = project(v, cr, sr);
          if (!pr.seen) continue;
          block(Math.round(C + pr.x * R) - 1, Math.round(C - pr.y * R) - 1, band.size, band.color);
        }
      }
      // пакет бежит по верхней полосе
      const head = (time * 0.32 + idx * 0.19) % 1;
      const sa = Math.sin((1 - head) * a.om) / Math.sin(a.om), sb = Math.sin(head * a.om) / Math.sin(a.om);
      const lift = 1 + (a.peak - 1) * Math.pow(Math.sin(Math.PI * head), 0.85);
      const pv: [number, number, number] = [
        (a.va[0] * sa + a.vb[0] * sb) * lift,
        (a.va[1] * sa + a.vb[1] * sb) * lift,
        (a.va[2] * sa + a.vb[2] * sb) * lift,
      ];
      const pp = project(pv, cr, sr);
      if (pp.seen) block(Math.round(C + pp.x * R) - 1, Math.round(C - pp.y * R) - 1, 3, WHITE);
    });

    // узлы и подписи
    NODES.forEach((n, i) => {
      const pr = project(toVec(n.lat, n.lon), cr, sr);
      const shown = pr.z > 0.12;
      labels[i].hidden = !shown;
      if (!shown) return;
      const sx = Math.round(C + pr.x * R), sy = Math.round(C - pr.y * R);
      const color = KIND_COLOR[n.kind];
      const blink = Math.floor(time * 2 + i) % 2 === 0;
      block(sx - 2, sy - 2, 5, [11, 11, 11]);
      block(sx - 1, sy - 1, 3, color);
      if (blink) setPix(sx, sy, WHITE);
      if (n.kind === 'you') {
        // расходящееся кольцо вокруг ВАС
        const r = 4 + ((time * 7) % 7);
        for (let a = 0; a < 40; a++) {
          const ang = (a / 40) * Math.PI * 2;
          setPix(Math.round(sx + Math.cos(ang) * r), Math.round(sy + Math.sin(ang) * r), color);
        }
      }
      labels[i].style.left = `${((sx + 0.5) / N) * 100}%`;
      labels[i].style.top = `${(sy / N) * 100}%`;
    });

    ctx.putImageData(img, 0, 0);
  }

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (!visible) { last = now; return; }
    if (now - last < 55) return; // ~18 кадров/с: ретро-ощущение
    rot += ((now - last) / 1000) * 0.16;
    last = now;
    frame(now);
  };

  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(canvas);

  if (reduced) frame(0);
  else raf = requestAnimationFrame(loop);

  return () => { cancelAnimationFrame(raf); io.disconnect(); labels.forEach((l) => l.remove()); };
}
