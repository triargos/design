import type { Html } from 'effect/ui/html';
import { Checkbox as KitCheckbox, type CheckboxProps } from 'effect/ui/kit';

import { dataAttrs } from './data.ts';
import { Icon } from './icon.ts';
import { IconMinus } from './icons.ts';
import { DrawnCheck, IconSwap } from './icon-swap.ts';

type CheckboxButton<M, R> = Html.Element<M, R, Html.EventsOf<'button'>, HTMLButtonElement, 'button'>;

export type CheckboxOptions<M, R = never> = {
  /** Needed when one view draws more than one checkbox outside a `Field`: a stable name, never a list index. */
  readonly key?: string | undefined;
  /** The kit's props: `checked`, `indeterminate`, `disabled`, `required`, `name`, `value`, `id`, `parent`. */
  readonly props: CheckboxProps;
  /** The message a toggle sends, from the state it leaves. */
  readonly onToggle?: ((event: { readonly checked: boolean }) => NoInfer<M> | undefined) | undefined;
  /** Another part's `h.button` to draw the root on, such as a `Field`'s `field.control(h.button)`; or `h.button` with
   * classes of your own, since the result is a child, not a builder. */
  readonly element?: CheckboxButton<M, R> | undefined;
};

/**
 * The kit's `Checkbox`, styled (`checkbox.css`). The kit's is a headless component, so this returns a child: two in one
 * view each need a `key`. Inside a `CheckboxGroup` it joins the group by `value`. The check draws in; the dash swaps in
 * for `indeterminate`.
 */
export const Checkbox = <M, R = never>(h: Html.H<M>, options: CheckboxOptions<M, R>) => {
  const { onToggle } = options;
  return KitCheckbox(h, {
    key: options.key,
    props: options.props,
    onEmit: { Toggled: (event) => onToggle?.(event) },
    view: (checkbox) =>
      checkbox
        .root(
          (options.element ?? (h.button as CheckboxButton<M, R>)).attrs(
            dataAttrs({ slot: 'checkbox', shape: 'square' }),
          ),
        )
        .children(
          checkbox
            .indicator(h.span.attrs(dataAttrs({ slot: 'checkbox-indicator' })))
            .children(
              IconSwap(h, { shown: checkbox.indeterminate }).children(Icon(h, IconMinus)),
              DrawnCheck(h, { shown: checkbox.checked && !checkbox.indeterminate }),
            ),
        ),
  });
};
