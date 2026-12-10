import { Button } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

export default staticExample('ButtonSizes', (h) =>
  h.div
    .class('flex flex-wrap items-center gap-2')
    .children(
      Button(h, { size: 'xs' }).children('Edit'),
      Button(h, { size: 'sm' }).children('Edit'),
      Button(h).children('Edit'),
      Button(h, { size: 'lg' }).children('Edit'),
    ),
);
