import type { DocsPage } from '../docs.ts';
import combinations from './combinations.ts';
import combinationsSource from './combinations.ts?raw';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import inRunningText from './in-running-text.ts';
import inRunningTextSource from './in-running-text.ts?raw';

export default {
  examples: [
    { title: 'Default', component: defaultExample, source: defaultSource },
    { title: 'Combinations', component: combinations, source: combinationsSource },
    { title: 'In running text', component: inRunningText, source: inRunningTextSource },
  ],
} satisfies DocsPage;
