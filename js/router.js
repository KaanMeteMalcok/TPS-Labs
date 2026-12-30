// Soft navigation between the pages, plus deep links to setup dialogs (setups.html#velvet).
// Inside a sandboxed preview only the hash can change, so the page name goes there instead.
const embedded = location.origin === 'null' || !!window.claude || /claude/.test(location.hostname);
const PAGES = ['index', 'setups', 'bakim', 'hizmet', 'philosophy', 'sss', 'istek'], SETUPS = ['apex', 'momentum', 'velvet', 'forge', 'drift'];
const base = new URL('.', document.baseURI).href;
let enhance, wasSetup = false;

const main = () => document.querySelector('main');
const current = () => main().dataset.page;

function parse(href) {
  const u = new URL(href, base), hash = u.hash.slice(1), file = u.pathname.split('/').pop().replace('.html', '') || 'index';
  if (embedded && PAGES.includes(hash)) return { page: hash };
  if (file === 'istek') return { page: file, pick: SETUPS.includes(hash) ? hash : '' };
  if (SETUPS.includes(hash)) return { page: 'setups', setup: hash };
  return { page: PAGES.includes(file) ? file : 'index' };
}

async function show({ page, setup, pick }, back) {
  if (page !== current()) {
    const res = await fetch(`${base}${page}.html`);
    if (!res.ok) throw new Error(res.status);
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    const swap = () => {
      main().replaceWith(document.adoptNode(doc.querySelector('main')));
      document.title = doc.title;
      document.querySelector('meta[name=description]').content = doc.querySelector('meta[name=description]').content;
      const canon = document.querySelector('link[rel=canonical]'), next = doc.querySelector('link[rel=canonical]');
      if (canon && next) canon.href = next.href;
      for (const a of document.querySelectorAll('.top nav a')) a.getAttribute('href') === `${page}.html` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
      if (!back) scrollTo({ top: 0, behavior: 'instant' });
      enhance();
      main().focus({ preventScroll: true });
    };
    if (document.startViewTransition && !setup) await document.startViewTransition(swap).updateCallbackDone; else swap();
  }
  if (pick) document.getElementById('request')?.pick(pick);
  for (const d of document.querySelectorAll('dialog[open]')) if (d.id !== setup) d.close();
  const dialog = setup && document.getElementById(setup);
  if (dialog && !dialog.open) { dialog.showModal(); dialog.scrollTop = 0; }
  document.documentElement.style.overflow = dialog ? 'hidden' : '';
  wasSetup = !!setup;
}

function go(href) {
  const to = parse(href), url = embedded ? `#${to.setup || to.page}` : `${base}${to.page === 'index' ? '' : to.page + '.html'}${to.setup || to.pick ? '#' + (to.setup || to.pick) : ''}`;
  const replace = wasSetup && to.page === 'setups'; // stepping through cards or closing one is not a new history entry
  return show(to).then(() => { try { history[replace ? 'replaceState' : 'pushState'](null, '', url); } catch { /* sandboxed */ } }, () => { location.href = href; });
}

export function startRouter(fn) {
  enhance = fn;
  if (current() === '404') return; // plain links there: its address can be any depth
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (e.target.matches('dialog')) return void go('setups.html');
    if (!a || a.target || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.getAttribute('href').startsWith('#') || !a.href.startsWith(base)) return;
    e.preventDefault(); go(a.getAttribute('href'));
  });
  document.addEventListener('cancel', e => { e.preventDefault(); go('setups.html'); }, true);
  document.addEventListener('keydown', e => {
    const d = document.querySelector('dialog[open]');
    if (d && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) d.querySelectorAll('header a')[e.key === 'ArrowLeft' ? 0 : 1].click();
  });
  const sync = () => show(parse(location.href), true).catch(() => {});
  addEventListener('popstate', sync);
  sync();
}
