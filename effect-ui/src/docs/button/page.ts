import type { DocsPage } from '../docs.ts';
import asLink from './as-link.ts';
import asLinkSource from './as-link.ts?raw';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import disabled from './disabled.ts';
import disabledSource from './disabled.ts?raw';
import iconOnly from './icon-only.ts';
import iconOnlySource from './icon-only.ts?raw';
import intentAndEmphasis from './intent-and-emphasis.ts';
import intentAndEmphasisSource from './intent-and-emphasis.ts?raw';
import open from './open.ts';
import openSource from './open.ts?raw';
import pending from './pending.ts';
import pendingSource from './pending.ts?raw';
import sizes from './sizes.ts';
import sizesSource from './sizes.ts?raw';
import withIcon from './with-icon.ts';
import withIconSource from './with-icon.ts?raw';

export default {
  tile: 'Intent and emphasis',
  examples: [
    { title: 'Default', description: 'No options: neutral/raised.', component: defaultExample, source: defaultSource },
    {
      title: 'Intent and emphasis',
      description: 'The five pairs.',
      component: intentAndEmphasis,
      source: intentAndEmphasisSource,
    },
    {
      title: 'Sizes',
      description: '24 / 32 / 36 / 40px; the default is the field height.',
      component: sizes,
      source: sizesSource,
    },
    {
      title: 'With icon',
      description: "`inline: 'inline-start'` or `'inline-end'` on the icon tightens the padding on that side.",
      component: withIcon,
      source: withIconSource,
    },
    {
      title: 'Icon only',
      description: 'The icon sizes match the text sizes. `aria-label` names the action.',
      component: iconOnly,
      source: iconOnlySource,
    },
    {
      title: 'As link',
      description: '`ButtonLink` draws a link as a button; it stays an `<a>`.',
      component: asLink,
      source: asLinkSource,
    },
    {
      title: 'Open',
      description: '`aria-expanded` while the menu it opens is open.',
      component: open,
      source: openSource,
    },
    {
      title: 'Pending',
      description:
        '`PendingButton` with `pending`: the label keeps the width; the spinner shows at least 800ms. The last one resolves after 150ms and still never flashes; while pending it takes no second press.',
      component: pending,
      source: pendingSource,
    },
    { title: 'Disabled', component: disabled, source: disabledSource },
  ],
} satisfies DocsPage;
