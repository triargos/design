import { BadgeLink } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** `BadgeLink` keeps the `<a>`: a badge that links somewhere, with a hover fill and a focus ring. */
export default staticExample('BadgeAsLink', (h) =>
  h.div
    .class('flex flex-wrap items-center gap-2')
    .children(
      BadgeLink(h, { intent: 'primary', href: '#website-redesign' }).children('Website redesign'),
      BadgeLink(h, { emphasis: 'outline', href: '#client-work' }).children('Client work'),
    ),
);
