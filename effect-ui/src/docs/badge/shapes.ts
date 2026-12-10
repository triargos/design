import { Badge } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** Rounded for a state; pill for a count or a filter chip. */
export default staticExample('BadgeShapes', (h) =>
  h.div
    .class('flex flex-wrap items-center gap-2')
    .children(
      Badge(h, { intent: 'info' }).children('New'),
      Badge(h, { intent: 'info', shape: 'pill' }).children('New'),
    ),
);
