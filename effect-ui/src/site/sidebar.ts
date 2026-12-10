import type { Html } from 'effect/ui/html';
import reactPages from 'virtual:react-docs-index';

import { dataAttrs } from '../pavo/data.ts';
import { docsPages } from '../docs/index.ts';
import { ProschuleLogo } from './logo.ts';
import { reactHref, SiteRoute } from './routes.ts';
import type { ThemePreference } from './theme.ts';

const GROUPS = ['Foundations', 'Components', 'Patterns'] as const;

const THEMES: ReadonlyArray<{ value: ThemePreference; label: string }> = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

const menuButton =
  'flex h-control-sm w-full items-center gap-related rounded-control px-item text-body text-sidebar-foreground outline-none transition-colors duration-feedback hover:bg-highlight hover:text-sidebar-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/24 aria-[current=page]:bg-card aria-[current=page]:font-medium aria-[current=page]:shadow-raised dark:aria-[current=page]:bg-foreground/6';

/** The wordmark: the proschule mark and the system's name, linking home. */
export const Wordmark = <M>(h: Html.H<M>) =>
  h.a
    .attr('href', SiteRoute.Home.href())
    .class('flex items-center gap-2 rounded-control-sm text-body font-medium text-sidebar-foreground')
    .children(ProschuleLogo(h), 'Pavo');

export type SidebarOptions<M> = {
  /** The current path, to mark its link. */
  readonly path: string;
  readonly theme: ThemePreference;
  readonly onTheme: (theme: ThemePreference) => M;
};

/**
 * The docs sidebar (`site/nav.tsx`): the wordmark, one group per docs group, the theme picker at the foot. A page
 * that isn't ported yet is greyed and opens on the React site.
 */
export const Sidebar = <M>(h: Html.H<M>, { path, theme, onTheme }: SidebarOptions<M>) =>
  h.div.class('flex h-full w-full shrink-0 flex-col text-sidebar-foreground md:w-64').children(
    h.div.class('px-3 pt-section max-md:hidden').children(h.header.class('px-2').children(Wordmark(h))),
    h.div.class('min-h-0 flex-1 overflow-y-auto px-1 pt-2').children(
      h.nav
        .attr('aria-label', 'Pages')
        .class('flex flex-col gap-2')
        .children(
          h.div.class('p-list-inset').children(
            h.a
              .attrs({ href: SiteRoute.Home.href(), 'aria-current': path === '/' ? 'page' : undefined })
              .class(menuButton)
              .children('Introduction'),
          ),
          GROUPS.map((group) =>
            h.div
              .key(group)
              .class('p-list-inset')
              .children(
                h.h2
                  .class(
                    'flex h-control-sm items-center rounded-control px-(--sidebar-label-pad-x) text-caption font-medium text-sidebar-foreground/70',
                  )
                  .children(group),
                h.ul.class('flex flex-col gap-tight').children(
                  reactPages
                    .filter((page) => page.group === group)
                    .map((page) => {
                      const ported = page.slug in docsPages;
                      const href = ported ? SiteRoute.Page.href({ params: { slug: page.slug } }) : reactHref(page.slug);
                      return h.li.key(page.slug).children(
                        h.a
                          .attrs({
                            href,
                            'aria-current': path === `/${page.slug}` ? 'page' : undefined,
                            title: ported ? undefined : 'Not ported yet: opens the React docs',
                            ...dataAttrs({ ported: ported ? undefined : 'no' }),
                          })
                          .class(menuButton, !ported && 'text-sidebar-foreground/45')
                          .children(page.name),
                      );
                    }),
                ),
              ),
          ),
        ),
    ),
    h.div.class('px-3 pt-related pb-section').children(
      h.div
        .attrs({ role: 'radiogroup', 'aria-label': 'Theme' })
        .class('flex w-full rounded-[calc(var(--radius-control)+2px)] bg-shell p-0.5')
        .children(
          THEMES.map(({ value, label }) =>
            h.button
              .key(value)
              .attrs({
                type: 'button',
                role: 'radio',
                'aria-checked': theme === value ? 'true' : 'false',
              })
              .class(
                'flex h-control-sm flex-1 items-center justify-center rounded-control px-3 text-control font-medium text-muted-foreground transition-colors duration-feedback outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/24 aria-checked:bg-card aria-checked:text-foreground aria-checked:shadow-raised dark:aria-checked:bg-foreground/10',
              )
              .on('click', onTheme(value))
              .children(label),
          ),
        ),
    ),
  );
