import type { Html } from 'effect/ui/html';
import reactPages from 'virtual:react-docs-index';

import { docsPages } from '../docs/index.ts';
import { ButtonLink, Icon, IconArrowRight } from '../pavo/index.ts';
import { ProschuleLogo } from './logo.ts';
import { REACT_SITE, SiteRoute } from './routes.ts';

/** The home page (`site/home.tsx`): every ported component, live, one tile each. */
export const Home = <M>(h: Html.H<M>, isPorted: (slug: string) => boolean) => {
  const ported = reactPages.filter((page) => isPorted(page.slug));
  return h.div.class('mx-auto flex w-full max-w-5xl flex-col gap-page').children(
    h.header
      .class('flex flex-col gap-section')
      .children(
        h.div.class('self-start [&_svg]:h-10').children(ProschuleLogo(h)),
        h.div
          .class('flex flex-col gap-tight')
          .children(
            h.h1.class('text-title text-balance').children('Pavo for effect/ui'),
            h.p
              .class('max-w-prose text-body text-pretty text-muted-foreground')
              .children(
                `The design system behind ProSchule products, ported to effect/ui: ${ported.length} of ${reactPages.length} pages so far. The rest open on `,
                h.a
                  .attrs({ href: REACT_SITE })
                  .class('text-foreground underline underline-offset-4')
                  .children('the React docs'),
                '.',
              ),
          ),
        h.div
          .class('flex flex-wrap gap-related')
          .children(
            ButtonLink(h, { href: SiteRoute.Settings.href() }).children(
              'See a whole page',
              Icon(h, IconArrowRight, { inline: 'inline-end' }),
            ),
          ),
      ),
    h.section
      .attr('aria-label', 'Components')
      .class('grid gap-related md:grid-cols-2 lg:grid-cols-3')
      .children(
        ported.map((page) => {
          const docs = docsPages[page.slug]!;
          const example = docs.examples.find((entry) => entry.title === docs.tile) ?? docs.examples[0]!;
          return h.div
            .key(page.slug)
            .class('flex min-w-0 flex-col overflow-hidden rounded-card border border-border')
            .children(
              h.div
                .class('flex min-h-40 flex-1 items-center justify-center bg-background p-section')
                .children(example.component(h, { key: page.slug })),
              h.a
                .attr('href', SiteRoute.Page.href({ params: { slug: page.slug } }))
                .class(
                  'flex items-center gap-3 border-t border-border bg-shell px-item py-1.5 outline-none transition-colors duration-feedback hover:bg-row-hover focus-visible:ring-3 focus-visible:ring-ring/24 focus-visible:ring-inset',
                )
                .children(
                  h.span.class('min-w-0 flex-1 truncate text-caption text-muted-foreground').children(page.name),
                  Icon(h, IconArrowRight).class('size-3.5 text-muted-foreground'),
                ),
            );
        }),
      ),
  );
};
