import { Schema } from 'effect';
import type { Component, View } from 'effect/ui';
import { Html } from 'effect/ui/html';

/**
 * One example of a page: a component that takes no props, so it can keep its own state (a switch that toggles, a
 * button that goes pending), and its source, shown under it. Write a stateless one with `staticExample`.
 */
export interface Example {
  /** The section title, as on the React page. */
  readonly title: string;
  readonly description?: string | undefined;
  /** An example that is a card or a page itself: laid out as a block, not centered as a row of controls. */
  readonly bare?: boolean | undefined;
  readonly component: Component.Mountable.Call<{}, never>;
  /** The example module's source (`import source from './default.ts?raw'`). */
  readonly source: string;
}

/** A ported page: the React page's examples, rebuilt in effect/ui. Title and description come from the React docs. */
export interface DocsPage {
  readonly examples: ReadonlyArray<Example>;
  /** The example the home page shows, by title: the first by default. */
  readonly tile?: string | undefined;
}

/** An example with no state: a view, as a component the docs page can mount. */
export const staticExample = (name: string, view: <M>(h: Html.H<M>) => View.Input<M>) =>
  Html.component({ name, model: Schema.Null, message: Schema.Never }).make({
    init: () => null,
    update: ($) => $.model,
    view: (h) => h.div.class('contents').children(view(h)),
  });
