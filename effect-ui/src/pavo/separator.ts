import type { Html } from 'effect/ui/html';
import { Separator as KitSeparator, type SeparatorElement, type SeparatorProps } from 'effect/ui/kit';

import { dataAttrs } from './data.ts';

/** The kit's `Separator`, styled (`separator.css`, on the kit's `data-orientation`). */
export const Separator = <M, R = never>(
  h: Html.H<M>,
  options: { readonly props?: SeparatorProps | undefined; readonly element?: SeparatorElement<M, R> | undefined } = {},
) =>
  KitSeparator(h, {
    element: (options.element ?? (h.div as SeparatorElement<M, R>)).attrs(dataAttrs({ slot: 'separator' })),
    props: options.props,
  });
