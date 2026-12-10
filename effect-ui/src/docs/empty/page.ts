import type { DocsPage } from '../docs.ts';
import bordered from './bordered.ts';
import borderedSource from './bordered.ts?raw';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import error from './error.ts';
import errorSource from './error.ts?raw';
import sizes from './sizes.ts';
import sizesSource from './sizes.ts?raw';

export default {
  examples: [
    {
      title: 'Default',
      description: '`EmptyMedia` (a skeleton stack), `EmptyTitle`, `EmptyDescription`, `EmptyContent`.',
      bare: true,
      component: defaultExample,
      source: defaultSource,
    },
    {
      title: 'Sizes',
      description: "`size: 'sm'` for a section inside a card.",
      bare: true,
      component: sizes,
      source: sizesSource,
    },
    {
      title: 'Bordered',
      description: 'A dashed edge, for an empty area on the page itself, not in a card.',
      bare: true,
      component: bordered,
      source: borderedSource,
    },
    {
      title: 'Error',
      description: '`role="alert"` and `EmptyMedia` with `variant: \'icon\'`: what failed, and the next step.',
      bare: true,
      component: error,
      source: errorSource,
    },
  ],
} satisfies DocsPage;
