import { Button, Icon, IconDots } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** `aria-label` names the action; the icon sizes match the text sizes, so a row of both lines up. */
export default staticExample('ButtonIconOnly', (h) =>
  h.div
    .class('flex flex-wrap items-center gap-2')
    .children(
      (['icon-sm', 'icon', 'icon-lg'] as const).map((size) =>
        Button(h, { size }).key(size).attr('aria-label', 'More').children(Icon(h, IconDots)),
      ),
    ),
);
