import type { DocsPage } from '../docs.ts';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import states from './states.ts';
import statesSource from './states.ts?raw';
import tall from './tall.ts';
import tallSource from './tall.ts?raw';

export default {
  examples: [
    {
      title: 'Default',
      description: 'At least 60px; grows with rows.',
      component: defaultExample,
      source: defaultSource,
    },
    { title: 'Tall', component: tall, source: tallSource },
    { title: 'States', description: 'Read-only, invalid, disabled.', component: states, source: statesSource },
  ],
} satisfies DocsPage;
