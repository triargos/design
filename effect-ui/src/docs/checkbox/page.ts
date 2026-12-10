import type { DocsPage } from '../docs.ts';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import disabled from './disabled.ts';
import disabledSource from './disabled.ts?raw';
import group from './group.ts';
import groupSource from './group.ts?raw';
import indeterminate from './indeterminate.ts';
import indeterminateSource from './indeterminate.ts?raw';
import invalid from './invalid.ts';
import invalidSource from './invalid.ts?raw';
import withDescription from './with-description.ts';
import withDescriptionSource from './with-description.ts?raw';
import withLabel from './with-label.ts';
import withLabelSource from './with-label.ts?raw';

export default {
  tile: 'With label',
  examples: [
    { title: 'Default', component: defaultExample, source: defaultSource },
    {
      title: 'Indeterminate',
      description: 'A parent that stands for a partial selection.',
      component: indeterminate,
      source: indeterminateSource,
    },
    {
      title: 'With label',
      description: "`Field` with `orientation: 'horizontal'`",
      component: withLabel,
      source: withLabelSource,
    },
    { title: 'With description', component: withDescription, source: withDescriptionSource },
    { title: 'Group', description: '`FieldSet` · `FieldLegend`', component: group, source: groupSource },
    { title: 'Disabled', component: disabled, source: disabledSource },
    {
      title: 'Invalid',
      description: 'The rim turns destructive, as on a text field.',
      component: invalid,
      source: invalidSource,
    },
  ],
} satisfies DocsPage;
