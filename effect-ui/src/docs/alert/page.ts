import type { DocsPage } from '../docs.ts';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import inASection from './in-a-section.ts';
import inASectionSource from './in-a-section.ts?raw';
import intents from './intents.ts';
import intentsSource from './intents.ts?raw';
import withAction from './with-action.ts';
import withActionSource from './with-action.ts?raw';
import withTitle from './with-title.ts';
import withTitleSource from './with-title.ts?raw';

export default {
  examples: [
    { title: 'Default', description: 'Info, body only.', component: defaultExample, source: defaultSource },
    {
      title: 'Intents',
      description: 'The intent’s subtle fill and its text; no edge, no icon.',
      component: intents,
      source: intentsSource,
    },
    {
      title: 'With title',
      description:
        'Title and body lines sit flush; the line height is the gap. The title is font-medium and keeps the intent color.',
      component: withTitle,
      source: withTitleSource,
    },
    {
      title: 'With action',
      description:
        'The button takes the alert’s intent, solid, at sm (`alertActionButton(intent)`), with the same inset as the text. Below sm the action stacks under the text.',
      component: withAction,
      source: withActionSource,
    },
    {
      title: 'In a section',
      description: 'An alert sits between cards, one group step apart.',
      bare: true,
      component: inASection,
      source: inASectionSource,
    },
  ],
} satisfies DocsPage;
