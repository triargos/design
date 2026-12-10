import { Card, CardContent, CardHeader, CardTitle, StatusDot } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** Projects by type: the dot is the color the workspace picked, or a category when it picked none. */
const PROJECTS = [
  { name: 'Website redesign', owner: 'Lena Park', type: 'Client work', color: '#8b5cf6' },
  { name: 'Q3 hiring plan', owner: 'Omar Haddad', type: 'Hiring', color: 'var(--category-4)' },
  { name: 'Onboarding guide', owner: 'Mia Chen', type: 'Training', color: 'var(--category-5)' },
] as const;

// The rows are drawn as React's `ItemList` draws them (`Item` isn't ported yet): a hairline between rows.
export default staticExample('StatusDotDataColor', (h) =>
  Card(h)
    .class('w-full max-w-md')
    .children(
      CardHeader(h).children(CardTitle(h).children('Projects')),
      CardContent(h).children(
        h.div.attrs({ role: 'list', 'data-edge': '' }).children(
          PROJECTS.map((project) =>
            h.div
              .key(project.name)
              .attr('role', 'listitem')
              .class(
                'relative after:absolute after:inset-x-item after:bottom-0 after:h-px after:bg-border-subtle last:after:opacity-0',
              )
              .children(
                h.div
                  .class('flex w-full flex-wrap items-center gap-3 px-item py-item text-body')
                  .children(
                    h.div
                      .class('flex min-w-0 flex-[1_1_6rem] flex-col gap-tight')
                      .children(
                        h.div.class('truncate font-medium').children(project.name),
                        h.p.class('text-muted-foreground').children(project.owner),
                      ),
                    h.span
                      .class('flex items-center gap-icon-gap text-caption text-muted-foreground')
                      .children(StatusDot(h, { color: project.color }), project.type),
                  ),
              ),
          ),
        ),
      ),
    ),
);
