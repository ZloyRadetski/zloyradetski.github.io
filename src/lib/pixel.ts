/** Пиксельные утилиты: «рваные» края секций и спрайты из строк. */

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

const uri = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

export const EDGE_COLS = 60;
export const EDGE_ROWS = 6;

/**
 * Маска пиксельного края: колонки разной высоты растут снизу вверх,
 * над ними разбросаны одиночные «осколки». Повторяется по горизонтали.
 */
export function edgeMask(seed: number): string {
  const r = rng(seed * 2654435761);
  const heights: number[] = [];
  let h = 2;
  for (let i = 0; i < EDGE_COLS; i++) {
    const d = r();
    if (d < 0.3) h -= 1; else if (d > 0.7) h += 1;
    h = Math.max(1, Math.min(EDGE_ROWS - 2, h));
    heights.push(h);
  }
  // замкнуть шов, чтобы плитка стыковалась
  heights[EDGE_COLS - 1] = heights[0];
  let d = '';
  heights.forEach((hh, x) => { d += `M${x} ${EDGE_ROWS - hh}h1v${hh}h-1z`; });
  // одиночные пиксели над краем
  for (let x = 0; x < EDGE_COLS; x++) {
    if (r() < 0.07) {
      const y = EDGE_ROWS - heights[x] - 1 - Math.floor(r() * 2);
      if (y >= 0) d += `M${x} ${y}h1v1h-1z`;
    }
  }
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${EDGE_COLS} ${EDGE_ROWS}" shape-rendering="crispEdges"><path d="${d}"/></svg>`);
}

/** Несколько разбросанных пикселей другого цвета над краем. */
export function sparkMask(seed: number): string {
  const r = rng(seed * 40503 + 7);
  let d = '';
  for (let i = 0; i < 7; i++) {
    const x = Math.floor(r() * EDGE_COLS);
    const y = Math.floor(r() * (EDGE_ROWS + 2));
    d += `M${x} ${y}h1v1h-1z`;
  }
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${EDGE_COLS} ${EDGE_ROWS + 2}" shape-rendering="crispEdges"><path d="${d}"/></svg>`);
}

export const edgeStyle = (seed: number) => `--edge:${edgeMask(seed)};--spark:${sparkMask(seed)}`;

export interface SpriteRect { x: number; y: number; w: number; fill: string }

/** Строки спрайта -> горизонтальные прямоугольники одного цвета. */
export function spriteRects(rows: string[], palette: Record<string, string>): { w: number; h: number; rects: SpriteRect[] } {
  const rects: SpriteRect[] = [];
  const w = Math.max(...rows.map((r) => r.length));
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      const fill = palette[ch];
      if (!fill) { x++; continue; }
      let run = 1;
      while (x + run < row.length && row[x + run] === ch) run++;
      rects.push({ x, y, w: run, fill });
      x += run;
    }
  });
  return { w, h: rows.length, rects };
}
