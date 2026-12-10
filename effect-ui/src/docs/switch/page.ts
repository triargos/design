import type { DocsPage } from '../docs.ts';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import disabled from './disabled.ts';
import disabledSource from './disabled.ts?raw';
import sizes from './sizes.ts';
import sizesSource from './sizes.ts?raw';
import withDescription from './with-description.ts';
import withDescriptionSource from './with-description.ts?raw';
import withLabel from './with-label.ts';
import withLabelSource from './with-label.ts?raw';

export default {
  examples: [
    { title: 'Default', component: defaultExample, source: defaultSource },
    { title: 'Sizes', description: '`default 20×36 · sm 16×28`', component: sizes, source: sizesSource },
    {
      title: 'With label',
      description: "`Field` with `orientation: 'horizontal'`, the switch at the end.",
      component: withLabel,
      source: withLabelSource,
    },
    { title: 'With description', component: withDescription, source: withDescriptionSource },
    { title: 'Disabled', component: disabled, source: disabledSource },
  ],
} satisfies DocsPage;
