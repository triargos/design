import { Card, CardContent, CardHeader, CardTitle } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** The shell: the header a title band on the tint, the content a panel inside it. Every block on a page is one. */
export default staticExample('CardDefault', (h) =>
  Card(h)
    .class('w-full max-w-xl')
    .children(
      CardHeader(h).children(CardTitle(h).children('Files')),
      CardContent(h).children(h.p.class('text-body text-muted-foreground').children('Card content.')),
    ),
);
