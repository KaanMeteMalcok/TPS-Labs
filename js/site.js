// Entry point: progressive enhancement only. Every page works as plain HTML without it.
import { startRouter } from './router.js?v=ce1ff89e';
import { initFilters } from './filters.js?v=c0689015';
import { initMotion } from './motion.js?v=6b1233d2';
import { initMode } from './mode.js?v=4ae2eebf';
import { initRequest } from './request.js?v=01082016';

const enhance = () => { initFilters(); initMotion(); initRequest(); };
initMode();
const menu = document.getElementById('menu'), open = on => menu.setAttribute('aria-expanded', on);
menu.addEventListener('click', () => open(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', e => { if (!e.target.closest('#menu')) open(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { open(false); menu.focus(); } });
enhance();
startRouter(enhance);
