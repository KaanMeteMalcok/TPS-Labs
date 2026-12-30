// Dark/light switch. Follows the device until the visitor chooses; <head> applies the mode before first paint.
export function initMode() {
  const root = document.documentElement, btn = document.getElementById('mode'), bar = document.querySelector('meta[name=theme-color]');
  const paint = () => { const dark = root.dataset.mode !== 'light'; btn.setAttribute('aria-label', dark ? 'Açık moda geç' : 'Karanlık moda geç'); bar.content = dark ? '#131E34' : '#FFFFFF'; };
  btn.addEventListener('click', () => {
    root.dataset.mode = root.dataset.mode === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('tps-mode', root.dataset.mode); } catch { /* storage blocked */ }
    paint();
  });
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', e => {
    try { if (localStorage.getItem('tps-mode')) return; } catch { /* storage blocked */ }
    root.dataset.mode = e.matches ? 'light' : 'dark'; paint();
  });
  paint();
}
