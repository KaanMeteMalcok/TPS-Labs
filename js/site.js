// Entry point: progressive enhancement only. Every page works as plain HTML without it.
import { startRouter } from './router.js?v=27370130';
import { initFilters } from './filters.js?v=c0689015';
import { initMotion } from './motion.js?v=6b1233d2';
import { initMode } from './mode.js?v=4ae2eebf';

const enhance = () => { initFilters(); initMotion(); };
initMode();
enhance();
startRouter(enhance);
