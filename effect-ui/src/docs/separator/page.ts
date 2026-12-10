import type { DocsPage } from '../docs.ts';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import vertical from './vertical.ts';
import verticalSource from './vertical.ts?raw';

export default {
  examples: [
    { title: 'Default', component: defaultExample, source: defaultSource },
    { title: 'Vertical', component: vertical, source: verticalSource },
  ],
} satisfies DocsPage;
