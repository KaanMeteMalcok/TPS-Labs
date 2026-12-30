export function initFilters() {
  const bar = document.querySelector('.filters');
  if (!bar) return;
  const items = [...document.querySelectorAll('[data-groups]')], status = document.getElementById('count');
  bar.addEventListener('click', e => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    const id = btn.dataset.filter;
    for (const b of bar.children) b.setAttribute('aria-pressed', b === btn);
    const apply = () => {
      for (const el of items) { el.hidden = id !== 'all' && !el.dataset.groups.split(' ').includes(id); el.classList.remove('wait'); }
      for (const g of document.querySelectorAll('.grid')) g.hidden = !g.querySelector('[data-groups]:not([hidden])');
    };
    apply();
    status.textContent = `${items.filter(el => !el.hidden).length} sonuç gösteriliyor`;
    btn.scrollIntoView({ block: 'nearest', inline: 'center' });
    const top = bar.nextElementSibling.nextElementSibling.offsetTop - 160;
    if (scrollY > top) scrollTo({ top });
  });
}
