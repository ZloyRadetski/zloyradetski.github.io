/** Кладёт текст в буфер обмена и на пару секунд меняет подпись кнопки. */
export async function copyText(text: string, button: HTMLElement, done: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // без HTTPS (локальная сеть) clipboard недоступен
    const area = document.createElement('textarea');
    area.value = text;
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    if (!ok) return;
  }
  button.dataset.label ??= button.textContent!;
  button.textContent = done;
  setTimeout(() => (button.textContent = button.dataset.label!), 1600);
}
