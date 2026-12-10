import { Badge } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** A task's state, in words. */
export default staticExample('BadgeDefault', (h) => Badge(h, { intent: 'success' }).children('Done'));
