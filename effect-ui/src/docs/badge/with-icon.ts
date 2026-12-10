import { Badge, Icon, IconCheck } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';
import { IconClock } from './icons.ts';

/** An icon before the text, sized by the badge. */
export default staticExample('BadgeWithIcon', (h) =>
  h.div
    .class('flex flex-wrap items-center gap-2')
    .children(
      Badge(h, { intent: 'success' }).children(Icon(h, IconCheck), 'Paid'),
      Badge(h, { intent: 'warning' }).children(Icon(h, IconClock), 'Due in 3 days'),
    ),
);
