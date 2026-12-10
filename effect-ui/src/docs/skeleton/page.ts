import type { DocsPage } from '../docs.ts';
import shapes from './shapes.ts';
import shapesSource from './shapes.ts?raw';
import textBlock from './text-block.ts';
import textBlockSource from './text-block.ts?raw';

export default {
  examples: [
    { title: 'Shapes', description: 'An avatar, a title, a line.', component: shapes, source: shapesSource },
    {
      title: 'Text block',
      description: 'A paragraph: full lines, the last one short.',
      component: textBlock,
      source: textBlockSource,
    },
  ],
} satisfies DocsPage;
