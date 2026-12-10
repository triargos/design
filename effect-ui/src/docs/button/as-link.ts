import { ButtonLink, Icon, IconArrowRight } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** `ButtonLink` keeps the `<a>`: a link that looks like a button, and the router follows it. */
export default staticExample('ButtonAsLink', (h) =>
  ButtonLink(h, { href: '#settings' }).children('Open settings', Icon(h, IconArrowRight, { inline: 'inline-end' })),
);
