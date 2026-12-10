import { Separator } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** A hairline in `border`, as the menu and button group rules. */
export default staticExample('SeparatorDefault', (h) =>
  h.div
    .class('flex w-80 flex-col gap-section')
    .children(
      h.span.class('text-body text-muted-foreground').children('Profile'),
      Separator(h),
      h.span.class('text-body text-muted-foreground').children('Notifications'),
    ),
);
