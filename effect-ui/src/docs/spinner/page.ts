import type { DocsPage } from '../docs.ts';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import inAButton from './in-a-button.ts';
import inAButtonSource from './in-a-button.ts?raw';
import sizes from './sizes.ts';
import sizesSource from './sizes.ts?raw';

export default {
  examples: [
    { title: 'Default', component: defaultExample, source: defaultSource },
    { title: 'Sizes', description: '`size` 16 · 20 · 24 · 32', component: sizes, source: sizesSource },
    {
      title: 'In a button',
      description:
        'Use `PendingButton` with `pending`, not a Spinner child: the label keeps the width; the spinner shows at least 800ms.',
      component: inAButton,
      source: inAButtonSource,
    },
  ],
} satisfies DocsPage;
