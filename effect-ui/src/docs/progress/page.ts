import type { DocsPage } from '../docs.ts';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import withLabelAndValue from './with-label-and-value.ts';
import withLabelAndValueSource from './with-label-and-value.ts?raw';

export default {
  examples: [
    { title: 'Default', component: defaultExample, source: defaultSource },
    {
      title: 'With label and value',
      description: '`label` · `showValue`',
      component: withLabelAndValue,
      source: withLabelAndValueSource,
    },
  ],
} satisfies DocsPage;
