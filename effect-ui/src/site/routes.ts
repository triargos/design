import { Schema } from 'effect';
import { Route } from 'effect/ui';

export const SiteRoute = Route.union({
  Home: Route.make('/'),
  Settings: Route.make('/settings'),
  Page: Route.make('/:slug', { params: { slug: Schema.String } }),
  NotFound: Route.make('/*'),
});
export type SiteRoute = typeof SiteRoute.Type;

/** The React docs, for a page not ported yet. */
export const REACT_SITE = 'https://pavo.proschule.de';
export const reactHref = (slug: string) => `${REACT_SITE}/${slug}`;
