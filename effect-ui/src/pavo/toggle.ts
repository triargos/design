import type { Html } from 'effect/ui/html';
import { Toggle as KitToggle, type ToggleElement, type ToggleProps } from 'effect/ui/kit';

import { type ButtonSize, buttonVariants } from './button.ts';

const toggleClass = (size: ButtonSize) =>
  buttonVariants({
    emphasis: 'ghost',
    size,
    className:
      'data-pressed:bg-[color-mix(in_oklch,var(--intent-subtle),var(--intent)_8%)] data-pressed:hover:bg-[color-mix(in_oklch,var(--intent-subtle),var(--intent)_8%)] data-pressed:disabled:bg-disabled',
  });

/**
 * The kit's `Toggle`, styled: a button that stays pressed (a filter, a mark, a flag). A neutral ghost; pressed, a quiet
 * fill one step deeper than hover. Called as the kit's, plus `size`.
 */
export const Toggle = <M, R = never>(
  h: Html.H<M>,
  options: {
    readonly props: ToggleProps;
    readonly onToggle?: ((event: { readonly pressed: boolean }) => NoInfer<M> | undefined) | undefined;
    readonly element?: ToggleElement<M, R> | undefined;
    readonly size?: ButtonSize | undefined;
  },
) => {
  const size = options.size ?? 'default';
  return KitToggle(h, {
    element: (options.element ?? (h.button as ToggleElement<M, R>))
      .attrs({ 'data-slot': 'toggle', 'data-size': size })
      .class(toggleClass(size)),
    props: options.props,
    onToggle: options.onToggle,
  });
};
