import type { View } from 'effect/ui';
import type { Html } from 'effect/ui/html';

import { dataAttrs } from './data.ts';

// `Card` is the shell: a light frame padded `card-inset`, around `CardHeader`, one `CardContent` panel and
// `CardFooter`. The React kit tells a part it sits in a card through context; here `card.css` reads it from where the
// part sits, so a `CardContent` or `CardHeader` outside a card restyles itself with no prop. `CollapsibleCard` is not
// ported.

export type CardIntent = 'neutral' | 'destructive' | 'warning';

/** `intent` colors the title; `emphasis: 'subtle'` also tints the frame in it. */
export const Card = <M>(
  h: Html.H<M>,
  options: { readonly intent?: CardIntent | undefined; readonly emphasis?: 'ghost' | 'subtle' | undefined } = {},
) => h.section.attrs(dataAttrs({ slot: 'card', intent: options.intent ?? 'neutral', emphasis: options.emphasis }));

/**
 * Title and description in the builder's children, `actions` at the end. The children land in the title column
 * (`forward`), so `CardHeader(h, { actions: [...] }).children(CardTitle(h).children('…'))` reads like the JSX.
 */
export const CardHeader = <M, const A extends View.Children<M> = []>(
  h: Html.H<M>,
  options: { readonly actions?: A | undefined } = {},
) => {
  const { actions } = options;
  return h.div
    .attrs(dataAttrs({ slot: 'card-heading' }))
    .forward((heading) =>
      h.div
        .attrs(dataAttrs({ slot: 'card-header' }))
        .children(
          h.div.attrs(dataAttrs({ slot: 'card-heading-row' })).children(heading),
          actions !== undefined && h.div.attrs(dataAttrs({ slot: 'card-actions' })).children(actions),
        ),
    );
};

export const CardTitle = <M>(h: Html.H<M>) => h.h2.attrs(dataAttrs({ slot: 'card-title' }));

export const CardDescription = <M>(h: Html.H<M>) => h.p.attrs(dataAttrs({ slot: 'card-description' }));

/**
 * The card's panel: padded `container`, clipping what it holds to its corners. A part that runs to the edge marks its
 * root `data-edge` and sits in it unpadded.
 */
export const CardContent = <M>(h: Html.H<M>) => h.div.attrs(dataAttrs({ slot: 'card-content', surface: 'card' }));

/** A band at the end of the card; its children sit in a row at the end (actions). The React kit's fold is not ported. */
export const CardFooter = <M>(h: Html.H<M>) => h.div.attrs(dataAttrs({ slot: 'card-footer' }));
