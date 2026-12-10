import { Button } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** The five pairs: main action, every other action, quiet action, irreversible, opens a confirmation. */
export default staticExample('ButtonVariants', (h) =>
  h.div
    .class('flex flex-wrap items-center gap-2')
    .children(
      Button(h, { intent: 'primary' }).children('Create project'),
      Button(h).children('Cancel'),
      Button(h, { emphasis: 'ghost' }).children('Skip'),
      Button(h, { intent: 'destructive' }).children('Delete forever'),
      Button(h, { intent: 'destructive', emphasis: 'subtle' }).children('Delete…'),
    ),
);
