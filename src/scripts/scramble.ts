/**
 * Текст проявляется из случайных символов: сначала шум, потом буквы слева направо.
 * Заголовок hero запускается сразу, остальные при появлении в экране.
 */
const SYMBOLS = '!<>-_\\/[]{}=+*^?#%$&@;:|~';

function randomFrom(pool: string[]): string {
  return pool[(Math.random() * pool.length) | 0];
}

export function runScramble(el: HTMLElement, final: string, delay = 0): void {
  const chars = Array.from(final);
  const alphabet = document.documentElement.lang === 'fa' || document.documentElement.lang === 'zh';
  // для персидского и китайского берём буквы самого текста: ширина шума близка к ширине текста
  const pool = alphabet ? chars.filter((c) => c.trim()) : Array.from(SYMBOLS);
  const duration = Math.min(1500, Math.max(700, chars.length * 42));
  const resolveAt = chars.map((_, i) => (i / chars.length) * duration * 0.72 + Math.random() * duration * 0.28);

  const render = (t: number) =>
    chars.map((c, i) => (!c.trim() || t >= resolveAt[i] ? c : randomFrom(pool))).join('');

  el.textContent = render(0);
  el.classList.add('sc-on');
  let start = 0;
  let last = 0;
  const tick = (now: number) => {
    if (!start) start = now;
    const t = now - start;
    if (t >= duration) { el.textContent = final; return; }
    if (now - last > 40) { el.textContent = render(t); last = now; }
    requestAnimationFrame(tick);
  };
  setTimeout(() => requestAnimationFrame(tick), delay);
}

export function initScramble(reduced: boolean): void {
  const els = [...document.querySelectorAll<HTMLElement>('[data-scramble]')];
  if (reduced) { els.forEach((e) => e.classList.add('sc-on')); return; }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        runScramble(el, el.dataset.final!, Number(el.dataset.scDelay ?? 0));
      }
    },
    { threshold: 0.6 },
  );
  for (const el of els) {
    el.dataset.final = (el.textContent ?? '').trim();
    // не-hero заголовки сначала в потоке, но невидимы (opacity 0 из CSS), поэтому раскладка не прыгает
    io.observe(el);
  }
}
