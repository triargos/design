import { Button, Icon, IconArrowRight, IconPlus } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** `inline: 'inline-start'` or `'inline-end'` on the icon tightens the padding on that side. */
export default staticExample('ButtonWithIcon', (h) =>
  h.div
    .class('flex flex-wrap items-center gap-2')
    .children(
      Button(h, { intent: 'primary' }).children(Icon(h, IconPlus, { inline: 'inline-start' }), 'New task'),
      Button(h).children('Next', Icon(h, IconArrowRight, { inline: 'inline-end' })),
    ),
);
