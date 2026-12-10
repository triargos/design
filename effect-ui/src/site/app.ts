import { Schema } from 'effect';
import { Command, Component, Head, Router, UiSchema } from 'effect/ui';
import { Html, HtmlHead } from 'effect/ui/html';
import reactPages from 'virtual:react-docs-index';

import { docsPages } from '../docs/index.ts';
import { Button, Icon, IconMenu, IconX } from '../pavo/index.ts';
import { SettingsPage } from '../settings-page.ts';
import { Home } from './home.ts';
import { NotFoundPage, PageNav, PortedPage, UnportedPage } from './pages.ts';
import { SiteRoute } from './routes.ts';
import { Sidebar, Wordmark } from './sidebar.ts';
import { SetTheme, ThemePreference } from './theme.ts';

const isPorted = (slug: string) => slug in docsPages;
const reactPage = (slug: string) => reactPages.find((page) => page.slug === slug);

export const AppMessage = UiSchema.TaggedEnum({
  ChangedRoute: { route: SiteRoute },
  ClickedTheme: { theme: ThemePreference },
  ClickedMenu: {},
});

/**
 * The docs site (`site/app.tsx`): the sidebar on the shell, the page on a raised panel. The sidebar lists every page
 * of the React docs; the ported ones open here.
 */
export const App = Html.component({
  name: 'App',
  props: Schema.Struct({ route: SiteRoute, theme: ThemePreference }),
  model: Schema.Struct({ route: SiteRoute, theme: ThemePreference, menuOpen: Schema.Boolean }),
  message: AppMessage,
})
  .make({
    init: ($) => ({ route: $.props.route, theme: $.props.theme, menuOpen: false }),
    update: {
      // A navigation closes the menu on a phone.
      ChangedRoute: ($, { route }) => $.evolve({ route, menuOpen: false }),
      ClickedTheme: ($, { theme }) => $.evolve({ theme }).run(SetTheme.make({ theme }).pipe(Command.asNoop)),
      ClickedMenu: ($) => $.evolve({ menuOpen: (open) => !open }),
    },
    subscriptions: ({ model }) => [
      Router.subscription(SiteRoute, model.route, (route) => AppMessage.ChangedRoute({ route })),
    ],
    head: ({ model }) => [
      Head.titleTemplate((title) => (title === 'Pavo' ? title : `${title} · Pavo`)),
      Head.title(
        SiteRoute.match(model.route, {
          Home: () => 'Pavo',
          Settings: () => 'Settings',
          Page: ({ params }) => reactPage(params.slug)?.name ?? 'Page not found',
          NotFound: () => 'Page not found',
        }),
      ),
      HtmlHead.lang('en'),
    ],
    view: (h, model) => {
      const path = SiteRoute.printPath(model.route);
      const sidebar = Sidebar(h, { path, theme: model.theme, onTheme: (theme) => AppMessage.ClickedTheme({ theme }) });
      const page = SiteRoute.match(model.route, {
        Home: () => Home(h, isPorted),
        Settings: () => SettingsPage(h, { key: path }),
        Page: ({ params: { slug } }) => {
          const entry = reactPage(slug);
          const docs = docsPages[slug];
          if (entry === undefined) return NotFoundPage(h);
          return [docs === undefined ? UnportedPage(h, entry) : PortedPage(h, entry, docs), PageNav(h, slug, isPorted)];
        },
        NotFound: () => NotFoundPage(h),
      });
      return h.div.class('relative flex h-dvh w-screen flex-col bg-sidebar font-sans antialiased').children(
        h.a
          .attr('href', '#content')
          .class(
            'sr-only z-50 rounded-control bg-background px-3 py-2 text-body shadow-md focus:not-sr-only focus:fixed focus:start-3 focus:top-3',
          )
          .children('Skip to content'),
        h.header.class('flex h-14 shrink-0 items-center gap-related px-3 md:hidden').children(
          Button(h, { emphasis: 'ghost', size: 'icon-sm', onPress: AppMessage.ClickedMenu() })
            .attrs({
              'aria-label': model.menuOpen ? 'Close menu' : 'Open menu',
              'aria-expanded': model.menuOpen ? 'true' : 'false',
            })
            .children(Icon(h, model.menuOpen ? IconX : IconMenu)),
          Wordmark(h),
        ),
        h.div.class('flex h-full min-h-0 shrink md:py-3 md:pe-3').children(
          // On a phone the sidebar replaces the page while the menu is open.
          h.div.class(model.menuOpen ? 'flex w-full md:w-auto' : 'hidden md:flex').children(sidebar),
          h.div
            .class('relative h-full min-w-0 flex-1', model.menuOpen && 'max-md:hidden')
            .children(
              h.main
                .attrs({ id: 'content', tabindex: '-1' })
                .class(
                  'relative h-full w-full [scrollbar-gutter:stable] overflow-y-auto overscroll-none bg-background text-foreground shadow-md ring ring-border/50 outline-none md:rounded-panel',
                )
                .children(h.div.class('px-5 pt-12 pb-28 md:px-10').children(page)),
            ),
        ),
      );
    },
  })
  .pipe(Component.provide(SetTheme.layer));
