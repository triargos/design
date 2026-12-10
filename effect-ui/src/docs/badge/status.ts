import { Badge } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** Task states: each state is one intent at the default `subtle`. */
export default staticExample('BadgeStatus', (h) =>
  h.div
    .class('flex flex-wrap items-center gap-2')
    .children(
      Badge(h).children('Draft'),
      Badge(h, { intent: 'info' }).children('In review'),
      Badge(h, { intent: 'warning' }).children('Blocked'),
      Badge(h, { intent: 'success' }).children('Done'),
      Badge(h, { intent: 'destructive' }).children('Overdue'),
    ),
);
