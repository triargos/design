import { Skeleton } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** A paragraph: full lines, the last one short. */
export default staticExample('SkeletonTextBlock', (h) =>
  h.div
    .class('flex w-96 flex-col gap-2')
    .children(
      Skeleton(h).class('h-4 w-1/3'),
      Skeleton(h).class('h-3 w-full'),
      Skeleton(h).class('h-3 w-full'),
      Skeleton(h).class('h-3 w-4/5'),
    ),
);
