import type { DocsPage } from '../docs.ts';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import disabled from './disabled.ts';
import disabledSource from './disabled.ts?raw';
import inAHeader from './in-a-header.ts';
import inAHeaderSource from './in-a-header.ts?raw';
import sizes from './sizes.ts';
import sizesSource from './sizes.ts?raw';
import toolbar from './toolbar.ts';
import toolbarSource from './toolbar.ts?raw';

export default {
  examples: [
    {
      title: 'Default',
      description: '`pressed` in `props` + `onToggle`: the value lives in your Model.',
      component: defaultExample,
      source: defaultSource,
    },
    {
      title: 'Sizes',
      description: 'As `Button`: `xs 24 · sm 32 · default 36 · lg 40`, and `icon-*`.',
      component: sizes,
      source: sizesSource,
    },
    {
      title: 'Toolbar',
      description: "Icon only, each with an `aria-label`; at rest it takes the toolbar's text color.",
      component: toolbar,
      source: toolbarSource,
    },
    {
      title: 'In a header',
      description: 'A filter beside the search.',
      component: inAHeader,
      source: inAHeaderSource,
    },
    { title: 'Disabled', component: disabled, source: disabledSource },
  ],
} satisfies DocsPage;
