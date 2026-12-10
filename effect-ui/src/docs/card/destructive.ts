import { Button, Card, CardContent, CardHeader, CardTitle } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** `intent: 'destructive'` marks only the title. Below sm the row stacks, the button full width. */
export default staticExample('CardDestructive', (h) =>
  Card(h, { intent: 'destructive' })
    .class('w-full max-w-xl')
    .children(
      CardHeader(h).children(CardTitle(h).children('Delete workspace')),
      CardContent(h).children(
        h.div
          .class('flex items-center justify-between gap-section max-sm:flex-col max-sm:items-stretch')
          .children(
            h.p
              .class('min-w-0 text-body text-pretty text-muted-foreground')
              .children('Removes every project, task and document for good.'),
            Button(h, { intent: 'destructive' }).children('Delete workspace'),
          ),
      ),
    ),
);
