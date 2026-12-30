// Entry point: progressive enhancement only. Every page works as plain HTML without it.
import { startRouter } from './router.js';
import { initFilters } from './filters.js';
import { initMotion } from './motion.js';
import { initMode } from './mode.js';

const enhance = () => { initFilters(); initMotion(); };
initMode();
enhance();
startRouter(enhance);
