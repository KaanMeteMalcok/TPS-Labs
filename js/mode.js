// Dark/light switch. The saved choice is applied in <head>, before first paint.
export function initMode() {
  const root = document.documentElement, btn = document.getElementById('mode'), bar = document.querySelector('meta[name=theme-color]');
  const paint = () => { const dark = root.dataset.mode !== 'light'; btn.setAttribute('aria-label', dark ? 'Açık moda geç' : 'Karanlık moda geç'); bar.content = dark ? '#131E34' : '#FFFFFF'; };
  btn.addEventListener('click', () => {
    root.dataset.mode = root.dataset.mode === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('tps-mode', root.dataset.mode); } catch { /* storage blocked */ }
    paint();
  });
  paint();
}
