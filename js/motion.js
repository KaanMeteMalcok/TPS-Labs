const still = matchMedia('(prefers-reduced-motion: reduce)');
let seen, layers = [], queued = false;

function drift() {
  queued = false;
  for (const el of layers) {
    const box = el.parentElement.getBoundingClientRect();
    if (box.bottom < -200 || box.top > innerHeight + 200) continue;
    const from = el.closest('.hero,.creed') ? -box.top : (innerHeight - box.height) / 2 - box.top;
    el.style.translate = `0 ${(from * -el.dataset.drift).toFixed(1)}px`;
  }
}
addEventListener('scroll', () => { if (!queued && layers.length) { queued = true; requestAnimationFrame(drift); } }, { passive: true });

export function initMotion() {
  seen?.disconnect(); layers = [];
  if (still.matches) return;
  layers = [...document.querySelectorAll('[data-drift]')];
  for (const el of document.querySelectorAll('[data-words]')) el.innerHTML = el.textContent.split(' ').map((w, i) => `<span class="word-in" style="transition-delay:${i * 35}ms">${w}</span>`).join(' ');
  seen = new IntersectionObserver(list => { for (const e of list) if (e.isIntersecting) { e.target.classList.remove('wait'); seen.unobserve(e.target); } }, { rootMargin: '0px 0px -8% 0px' });
  // Only hide what is still below the fold, so nothing on screen ever blinks out.
  for (const el of document.querySelectorAll('[data-reveal],.word-in')) if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); seen.observe(el); }
  drift();
}
