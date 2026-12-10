import { Badge, Card, CardContent, CardHeader, CardTitle } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** Peer cards sit one group step apart, in a stack or in columns. */
export default staticExample('CardStacked', (h) =>
  h.div.class('flex w-full max-w-xl flex-col gap-section').children(
    h.div.class('grid gap-section sm:grid-cols-2').children(
      ['Website redesign', 'Mobile app'].map((title) =>
        Card(h)
          .key(title)
          .children(
            CardHeader(h).children(CardTitle(h).children(title)),
            CardContent(h).children(
              h.div
                .class('flex flex-col items-start gap-2')
                .children(
                  Badge(h, { intent: 'success' }).children('Active'),
                  h.p.class('text-body text-muted-foreground').children('Two cards side by side.'),
                ),
            ),
          ),
      ),
    ),
    Card(h).children(
      CardHeader(h).children(CardTitle(h).children('Documents')),
      CardContent(h).children(h.p.class('text-body text-muted-foreground').children('One card across the full width.')),
    ),
  ),
);
