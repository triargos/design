import { Badge } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** 24px; `sm` (20px) for a count in a dense row or the sidebar. */
export default staticExample('BadgeSizes', (h) =>
  h.div
    .class('flex flex-wrap items-center gap-2')
    .children(Badge(h).children('Draft'), Badge(h, { size: 'sm' }).children('Draft')),
);
