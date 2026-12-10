import type { DocsPage } from '../docs.ts';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import file from './file.ts';
import fileSource from './file.ts?raw';
import ghost from './ghost.ts';
import ghostSource from './ghost.ts?raw';
import states from './states.ts';
import statesSource from './states.ts?raw';
import withLabel from './with-label.ts';
import withLabelSource from './with-label.ts?raw';

export default {
  examples: [
    {
      title: 'Default',
      description: '36px, text-control; 16px below md, so iOS does not zoom.',
      component: defaultExample,
      source: defaultSource,
    },
    { title: 'With label', component: withLabel, source: withLabelSource },
    { title: 'File', component: file, source: fileSource },
    {
      title: 'Ghost',
      description:
        "`emphasis: 'ghost'`: a value in a list edited in place reads as text and shows as the field on hover and focus.",
      component: ghost,
      source: ghostSource,
    },
    {
      title: 'States',
      description:
        'Read-only keeps the text selectable and never rings; invalid turns the edge; disabled drops the lift.',
      component: states,
      source: statesSource,
    },
  ],
} satisfies DocsPage;
