import { initScramble } from './scramble';
import { startGlobe } from './globe';
import { startTrail } from './trail';

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* шапка */
const header = document.getElementById('header')!;
const onScroll = () => header.classList.toggle('is-stuck', scrollY > 16);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* мобильное меню */
const burger = document.getElementById('burger');
const mnav = document.getElementById('mnav');
if (burger && mnav) {
  const setMenu = (open: boolean) => {
    mnav.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    header.classList.toggle('menu-open', open);
  };
  burger.addEventListener('click', () => setMenu(mnav.hidden));
  mnav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('resize', () => { if (innerWidth > 1180) setMenu(false); });
}

/* символы -> буквы */
initScramble(reduced);

/* пиксельный след за курсором и пальцем (без reduced-motion) */
if (!reduced) startTrail();

/* пиксельный земной шар */
const globe = document.getElementById('globe') as HTMLCanvasElement | null;
if (globe) startGlobe(globe, reduced);

/* бесконечные CSS-анимации идут только в видимых секциях */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) (e.target as HTMLElement).classList.toggle('off', !e.isIntersecting);
  }, { rootMargin: '80px' });
  document.querySelectorAll('[data-anim]').forEach((el) => io.observe(el));
}

/* hero: остальное проявляется после заголовка (CSS-переходы вместо библиотеки анимаций) */
const hero = document.getElementById('top');
if (hero) {
  const items = [...hero.querySelectorAll<HTMLElement>('[data-hero]')];
  if (reduced) items.forEach((el) => el.classList.add('in'));
  else {
    items.forEach((el, i) => (el.style.transitionDelay = `${i * 120}ms`));
    setTimeout(() => items.forEach((el) => el.classList.add('in')), 900);
  }
}
