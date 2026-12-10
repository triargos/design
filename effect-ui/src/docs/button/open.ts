import { Button, Icon, IconChevronDown, IconDots } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** `aria-expanded` keeps the pressed look while the menu it opens is open. */
export default staticExample('ButtonOpen', (h) =>
  h.div
    .class('flex items-center gap-2')
    .children(
      Button(h)
        .attrs({ 'aria-expanded': 'true', 'aria-haspopup': 'menu' })
        .children('Options', Icon(h, IconChevronDown, { inline: 'inline-end' })),
      Button(h, { emphasis: 'ghost', size: 'icon' })
        .attrs({ 'aria-expanded': 'true', 'aria-haspopup': 'menu', 'aria-label': 'More' })
        .children(Icon(h, IconDots)),
    ),
);
