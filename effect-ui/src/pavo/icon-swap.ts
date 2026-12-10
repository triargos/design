import type { Html } from 'effect/ui/html';

import { dataAttrs } from './data.ts';

/**
 * One icon of a swap: icons share a grid cell, the one that shows is `shown` (`data-shown`). In from 25% and blurred,
 * out the same way. CSS transitions, so a quick toggle reverses from where it is. Reduced motion: a cross-fade. Styles:
 * `icon-swap.css`.
 */
export const IconSwap = <M>(h: Html.H<M>, options: { readonly shown: boolean }) =>
  h.span.attrs(dataAttrs({ slot: 'icon-swap', shown: options.shown }));

/** A check that swaps in like any icon and draws its stroke from the short arm to the long one. */
export const DrawnCheck = <M>(h: Html.H<M>, options: { readonly shown: boolean }) =>
  IconSwap(h, options).children(
    h.svg
      .attrs({
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true',
      })
      .class('tabler-icon')
      .children(h.path.attrs({ d: 'M4 12l5 5L20 6', pathLength: '1', ...dataAttrs({ slot: 'drawn-check' }) })),
  );
