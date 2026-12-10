import { Skeleton } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** `Skeleton` in the shape of the content: an avatar, a title, a line. */
export default staticExample('SkeletonShapes', (h) =>
  h.div.class('flex w-80 flex-col gap-4').children(
    [0, 1].map((row) =>
      h.div
        .key(String(row))
        .class('flex items-center gap-3')
        .children(
          Skeleton(h).class('size-9 rounded-full'),
          h.div
            .class('flex flex-1 flex-col gap-2')
            .children(Skeleton(h).class('h-3.5 w-2/5'), Skeleton(h).class('h-3 w-3/5')),
        ),
    ),
  ),
);
