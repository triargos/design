import type { DocsPage } from '../docs.ts';
import dataColor from './data-color.ts';
import dataColorSource from './data-color.ts?raw';
import variants from './variants.ts';
import variantsSource from './variants.ts?raw';
import withLabel from './with-label.ts';
import withLabelSource from './with-label.ts?raw';

export default {
  examples: [
    { title: 'Variants', component: variants, source: variantsSource },
    {
      title: 'Data color',
      description:
        'A color the workspace picked, or a category: `color` instead of `intent`, and the dot is exactly that color.',
      component: dataColor,
      source: dataColorSource,
    },
    {
      title: 'With label',
      description: 'In a dense row, where a badge would be too loud.',
      component: withLabel,
      source: withLabelSource,
    },
  ],
} satisfies DocsPage;
