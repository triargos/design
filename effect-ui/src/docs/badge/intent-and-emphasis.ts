import { Badge } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** An intent at subtle (the default); solid when it needs action, outline in dense lists. */
export default staticExample('BadgeIntentAndEmphasis', (h) =>
  h.div
    .class('flex flex-col gap-2')
    .children(
      h.div
        .class('flex flex-wrap items-center gap-2')
        .children(
          Badge(h).children('Draft'),
          Badge(h, { intent: 'primary' }).children('Selected'),
          Badge(h, { intent: 'info' }).children('New'),
          Badge(h, { intent: 'success' }).children('Done'),
          Badge(h, { intent: 'warning' }).children('Blocked'),
          Badge(h, { intent: 'destructive' }).children('Overdue'),
        ),
      h.div
        .class('flex flex-wrap items-center gap-2')
        .children(
          Badge(h, { intent: 'warning', emphasis: 'solid' }).children('Needs review'),
          Badge(h, { emphasis: 'outline' }).children('Archived'),
        ),
    ),
);
