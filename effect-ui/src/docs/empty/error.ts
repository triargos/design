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
import { IconCloudOff } from './icons.ts';

/** A failure: `role="alert"`, an icon, what happened, and the next step. */
export default staticExample('EmptyError', (h) =>
  Card(h)
    .class('w-full max-w-xl')
    .children(
      CardHeader(h).children(CardTitle(h).children('Recent activity')),
      CardContent(h).children(
        Empty(h)
          .attrs({ role: 'alert' })
          .children(
            EmptyMedia(h, { variant: 'icon' }).children(Icon(h, IconCloudOff)),
            EmptyTitle(h).children('Can’t reach the server'),
            EmptyDescription(h).children('The activity couldn’t be loaded. Your work is saved; try again in a minute.'),
            EmptyContent(h).children(Button(h, { intent: 'primary' }).children('Try again')),
          ),
      ),
    ),
);
