import { Separator } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** `orientation: 'vertical'` between items in a row. */
export default staticExample('SeparatorVertical', (h) =>
  h.div
    .class('flex h-6 items-center gap-related text-body text-muted-foreground')
    .children(
      h.span.children('Draft'),
      Separator(h, { props: { orientation: 'vertical' } }),
      h.span.children('Last saved 9:30 AM'),
    ),
);
