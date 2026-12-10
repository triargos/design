import type { Html } from 'effect/ui/html';
import { Toggle as KitToggle, type ToggleElement, type ToggleProps } from 'effect/ui/kit';

import type { ButtonSize } from './button.ts';
import { dataAttrs } from './data.ts';

/**
 * The kit's `Toggle`, styled: a button that stays pressed (a filter, a mark, a flag). A neutral ghost; pressed, a quiet
 * fill one step deeper than hover. Styles: `button.css`.
 */
export const Toggle = <M, R = never>(
  h: Html.H<M>,
  options: {
    readonly props: ToggleProps;
    readonly onToggle?: ((event: { readonly pressed: boolean }) => NoInfer<M> | undefined) | undefined;
    readonly element?: ToggleElement<M, R> | undefined;
    readonly size?: ButtonSize | undefined;
  },
) =>
  KitToggle(h, {
    element: (options.element ?? (h.button as ToggleElement<M, R>)).attrs(
      dataAttrs({ slot: 'toggle', intent: 'neutral', emphasis: 'ghost', size: options.size ?? 'default' }),
    ),
    props: options.props,
    onToggle: options.onToggle,
  });
