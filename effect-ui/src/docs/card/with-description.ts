import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** One sentence under the title. */
export default staticExample('CardWithDescription', (h) =>
  Card(h)
    .class('w-full max-w-xl')
    .children(
      CardHeader(h).children(
        CardTitle(h).children('Notifications'),
        CardDescription(h).children('When we send you an email.'),
      ),
      CardContent(h).children(h.p.class('text-body text-muted-foreground').children('Card content.')),
    ),
);
