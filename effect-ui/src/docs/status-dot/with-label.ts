import { Card, CardContent, CardHeader, CardTitle, StatusDot } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** The dot alone is decorative: the label names the state. */
export default staticExample('StatusDotWithLabel', (h) =>
  Card(h)
    .class('w-full max-w-md')
    .children(
      CardHeader(h).children(CardTitle(h).children('Members')),
      CardContent(h).children(
        // A row as React's `Item` draws it (`Item` isn't ported yet).
        h.div.attrs({ role: 'list', 'data-edge': '' }).children(
          h.div
            .attr('role', 'listitem')
            .class('flex w-full flex-wrap items-center gap-3 px-item py-item text-body')
            .children(
              h.div
                .class('flex min-w-0 flex-[1_1_6rem] flex-col gap-tight')
                .children(
                  h.div.class('truncate font-medium').children('Lena Park'),
                  h.p.class('text-muted-foreground').children('Design'),
                ),
              h.span
                .class('flex items-center gap-icon-gap text-caption text-muted-foreground')
                .children(StatusDot(h, { intent: 'success' }), 'Online'),
            ),
        ),
      ),
    ),
);
