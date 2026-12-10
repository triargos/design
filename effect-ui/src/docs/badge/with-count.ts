import { Badge } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** A count beside its label: a small solid pill. */
export default staticExample('BadgeWithCount', (h) =>
  h.div
    .class('flex items-center gap-2 text-body')
    .children(
      'Assigned to me',
      Badge(h, { intent: 'primary', emphasis: 'solid', shape: 'pill', size: 'sm' }).children('3'),
    ),
);
