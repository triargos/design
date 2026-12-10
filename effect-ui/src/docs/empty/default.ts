import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
  Icon,
} from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';
import { IconUpload } from './icons.ts';

/** In a card: a skeleton stack, a title, one line, one action. */
export default staticExample('EmptyDefault', (h) =>
  Card(h)
    .class('w-full max-w-xl')
    .children(
      CardHeader(h).children(CardTitle(h).children('Documents')),
      CardContent(h).children(
        Empty(h).children(
          EmptyMedia(h),
          EmptyTitle(h).children('No documents yet'),
          EmptyDescription(h).children('Uploaded documents show up here, ready to share with the team.'),
          EmptyContent(h).children(
            Button(h).children(Icon(h, IconUpload, { inline: 'inline-start' }), 'Upload documents'),
          ),
        ),
      ),
    ),
);
