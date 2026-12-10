import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Empty,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
} from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** `Empty` with `size: 'sm'` in the content. */
export default staticExample('CardEmpty', (h) =>
  Card(h)
    .class('w-full max-w-xl')
    .children(
      CardHeader(h).children(CardTitle(h).children('Documents')),
      CardContent(h).children(
        Empty(h, { size: 'sm' }).children(
          EmptyMedia(h),
          EmptyTitle(h).children('No documents yet'),
          EmptyDescription(h).children('Uploaded documents show up here.'),
        ),
      ),
    ),
);
