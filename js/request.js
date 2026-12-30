// The request form writes an e-mail in the visitor's own mail app. Nothing is sent to or stored by the site.
export function initRequest() {
  const form = document.getElementById('request');
  if (!form) return;
  const pic = document.getElementById('pick'), sent = document.getElementById('sent'), copy = document.getElementById('copy'), first = pic.getAttribute('src');
  const text = () => ['Ad', 'Küp', 'Setup', 'Teslim', 'Not'].map(k => [k, String(new FormData(form).get(k) || '').trim()]).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  const show = () => { const id = form.querySelector('[name=Setup]:checked + span > b')?.className; pic.src = id ? `img/${id}.webp` : first; };
  form.addEventListener('change', show);
  form.addEventListener('submit', e => {
    e.preventDefault();
    location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent('Setup isteği: ' + new FormData(form).get('Setup'))}&body=${encodeURIComponent(text().replace(/\n/g, '\r\n'))}`;
    sent.textContent = `E-posta uygulaman açılmadıysa metni kopyalayıp ${form.dataset.to} adresine gönder.`;
    copy.hidden = false;
  });
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(text()); sent.textContent = `Kopyalandı. ${form.dataset.to} adresine gönderebilirsin.`; }
    catch { sent.textContent = `Kopyalanamadı. Bilgilerini ${form.dataset.to} adresine yazabilirsin.`; }
  });
  form.pick = id => { const b = form.querySelector(`[name=Setup] + span > b.${id}`); if (b) { b.parentElement.previousElementSibling.checked = true; show(); } };
}
