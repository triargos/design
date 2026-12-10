import { Button } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

export default staticExample('ButtonDisabled', (h) =>
  h.div
    .class('flex flex-wrap items-center gap-2')
    .children(
      Button(h, { intent: 'primary', props: { disabled: true } }).children('Save'),
      Button(h, { props: { disabled: true } }).children('Cancel'),
      Button(h, { emphasis: 'ghost', props: { disabled: true } }).children('Skip'),
    ),
);
