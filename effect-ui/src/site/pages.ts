import type { View } from 'effect/ui';
import type { Html } from 'effect/ui/html';
import reactPages, { type ReactDocsPage } from 'virtual:react-docs-index';

import { ButtonLink, Icon, IconArrowLeft, IconArrowRight, IconExternalLink } from '../pavo/index.ts';
import type { DocsPage } from '../docs/docs.ts';
import { ExampleSection } from './example-section.ts';
import { reactHref, SiteRoute } from './routes.ts';

/** A page's path on this site: its own when ported, else the React page. */
export const pageHref = (page: ReactDocsPage, ported: boolean) =>
  ported ? SiteRoute.Page.href({ params: { slug: page.slug } }) : reactHref(page.slug);

const hairline = <M>(h: Html.H<M>) => h.div.attr('aria-hidden', 'true').class('h-px shrink-0 bg-border');

/** `FoundationPage` in docs mode: the title, the lead sentence, a hairline, then the sections. */
const pageFrame = <M>(
  h: Html.H<M>,
  options: { readonly title: string; readonly description: string; readonly action?: View.Input<M> },
  body: View.Input<M>,
) =>
  h.div
    .class('mx-auto flex w-full max-w-3xl flex-col gap-page')
    .children(
      h.header
        .class('flex flex-col gap-tight')
        .children(
          h.div
            .class('flex items-center gap-tight')
            .children(h.h1.class('text-heading').children(options.title), options.action),
          h.p.class('max-w-prose text-body text-pretty text-muted-foreground').children(options.description),
        ),
      hairline(h),
      h.div.class('flex flex-col gap-page').children(body),
    );

const reactLink = <M>(h: Html.H<M>, page: ReactDocsPage) =>
  ButtonLink(h, { href: reactHref(page.slug), emphasis: 'ghost', size: 'icon-sm' })
    .attrs({ target: '_blank', rel: 'noreferrer', 'aria-label': `${page.name} in the React docs` })
    .class('text-muted-foreground')
    .children(Icon(h, IconExternalLink));

/** The source as an app writes it: Pavo from the package, not from this repo's folder. */
const published = (source: string) => source.replaceAll(/'(\.\.\/)+pavo\/index\.ts'/g, "'@pavo/effect-ui'");

/** A ported page: every example, live, with its effect/ui source. */
export const PortedPage = <M>(h: Html.H<M>, page: ReactDocsPage, docs: DocsPage) =>
  pageFrame(
    h,
    { title: page.name, description: page.description, action: reactLink(h, page) },
    docs.examples.map((example) =>
      ExampleSection(h, {
        key: `${page.slug}/${example.title}`,
        props: {
          title: example.title,
          description: example.description,
          source: published(example.source),
          bare: example.bare === true,
        },
        slots: { example: example.component(h, {}) },
      }),
    ),
  );

/** A page of the React docs that isn't ported yet. */
export const UnportedPage = <M>(h: Html.H<M>, page: ReactDocsPage) =>
  pageFrame(
    h,
    { title: page.name, description: page.description },
    h.div
      .class('flex flex-col items-start gap-section rounded-card border border-dashed border-border p-section')
      .children(
        h.p
          .class('max-w-prose text-body text-pretty text-muted-foreground')
          .children(`${page.name} isn't ported to effect/ui yet. The React docs have the page.`),
        ButtonLink(h, { href: reactHref(page.slug) }).children(
          `Open ${page.name} in the React docs`,
          Icon(h, IconExternalLink, { inline: 'inline-end' }),
        ),
      ),
  );

export const NotFoundPage = <M>(h: Html.H<M>) =>
  pageFrame(
    h,
    { title: 'Page not found', description: 'This address has no page. Pick one from the menu.' },
    h.div.children(ButtonLink(h, { href: SiteRoute.Home.href() }).children('Go to the introduction')),
  );

/** Previous and next page, in sidebar order (`PageNav` in `site/app.tsx`). */
export const PageNav = <M>(h: Html.H<M>, slug: string, isPorted: (slug: string) => boolean) => {
  const index = reactPages.findIndex((page) => page.slug === slug);
  const link = (page: ReactDocsPage | undefined, rel: 'prev' | 'next') =>
    page === undefined
      ? h.span.class('flex-1')
      : h.a
          .attrs({ href: pageHref(page, isPorted(page.slug)), rel })
          .class(
            'flex flex-1 flex-nowrap items-center gap-3 rounded-block border border-border px-item py-item text-body no-underline outline-none transition-colors duration-feedback hover:bg-row-hover focus-visible:ring-3 focus-visible:ring-ring/24',
            rel === 'next' && 'flex-row-reverse text-end',
          )
          .children(
            Icon(h, rel === 'prev' ? IconArrowLeft : IconArrowRight).class('size-4 text-muted-foreground'),
            h.div
              .class('flex min-w-0 flex-1 flex-col', rel === 'next' && 'items-end')
              .children(
                h.span.class('text-caption text-muted-foreground').children(rel === 'prev' ? 'Previous' : 'Next'),
                h.span
                  .class('block truncate font-medium', !isPorted(page.slug) && 'text-muted-foreground')
                  .children(page.name),
              ),
          );
  return h.nav
    .attr('aria-label', 'Previous and next page')
    .class('mx-auto mt-page flex w-full max-w-3xl gap-related')
    .children(link(reactPages[index - 1], 'prev'), link(reactPages[index + 1], 'next'));
};
