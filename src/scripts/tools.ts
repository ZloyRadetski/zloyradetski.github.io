// Инструменты: всё вычисляется на странице, никаких запросов с введёнными данными.
import qrcode from 'qrcode-generator';
import { buildProfile, profileLink, subscriptionLinks, type ProfileOptions } from '../lib/profile';
import { copyText } from './copy';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;

function drawQr(box: HTMLElement, text: string): void {
  box.replaceChildren();
  box.hidden = !text;
  if (!text) return;
  try {
    const qr = qrcode(0, 'L');
    qr.addData(text);
    qr.make();
    // разметку строит библиотека из матрицы модулей, текст пользователя в неё не попадает
    box.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 16, scalable: true });
  } catch {
    box.textContent = box.dataset.big ?? '';
  }
}

/* ── конструктор профиля ── */
const form = $<HTMLFormElement>('#builder');
let profile = '';
let link = '';
const build = () => {
  const data = new FormData(form);
  const text = (k: string) => String(data.get(k) ?? '');
  const options = {
    name: text('name'), lan: data.has('lan'), ads: data.has('ads'), quic: data.has('quic'),
    torrent: text('torrent'), country: text('country'), final: text('final'),
    direct: text('direct'), proxy: text('proxy'), block: text('block'),
  } as ProfileOptions;
  const result = buildProfile(options);
  profile = result.text;
  link = profileLink(profile);
  $('#profile-text').textContent = profile;
  $<HTMLInputElement>('#profile-link').value = link;
  $<HTMLAnchorElement>('#profile-open').href = link;
  const warn = $('#profile-skipped');
  warn.hidden = !result.skipped.length;
  warn.textContent = `${warn.dataset.label} ${result.skipped.join(', ')}`;
  drawQr($('#profile-qr'), link);
};
form.addEventListener('input', build);
form.addEventListener('submit', (e) => e.preventDefault());
build();

/* ── генератор ссылок ── */
const linkForm = $<HTMLFormElement>('#linker');
const update = () => {
  const url = $<HTMLInputElement>('#sub-url').value;
  const links = subscriptionLinks(url, $<HTMLInputElement>('#sub-name').value);
  $('#sub-bad').hidden = !url.trim() || !!links;
  $('#sub-http').hidden = !links || !/^http:/i.test(url.trim());
  $('#sub-out').hidden = !links;
  $<HTMLInputElement>('#sub-skipi').value = links?.skipi ?? '';
  $<HTMLInputElement>('#sub-clash').value = links?.clash ?? '';
  drawQr($('#sub-qr'), links?.skipi ?? '');
};
linkForm.addEventListener('input', update);
linkForm.addEventListener('submit', (e) => e.preventDefault());
update();

/* ── копирование ── */
for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-copy-from]')) {
  button.addEventListener('click', () => {
    const source = $(button.dataset.copyFrom!);
    const value = source instanceof HTMLInputElement ? source.value : source.textContent!;
    void copyText(value, button, button.dataset.done!);
  });
}
