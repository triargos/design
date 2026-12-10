import { cva } from 'class-variance-authority';
import type { Html } from 'effect/ui/html';
import { Checkbox as KitCheckbox, type CheckboxProps } from 'effect/ui/kit';

import { Icon } from './icon.ts';
import { IconMinus } from './icons.ts';
import { DrawnCheck, IconSwap } from './icon-swap.ts';

/**
 * A `--checkbox-size` control, shared by `Checkbox` and a radio item. Resting: a small field; checked: the flat brand
 * fill. The `after:` box grows the target past the label gap.
 */
export const selectionControlVariants = cva(
  [
    'peer relative flex size-(--checkbox-size) shrink-0 items-center justify-center bg-surface shadow-selection inset-ring inset-ring-(--edge-field) outline-none',
    'dark:not-data-checked:not-data-indeterminate:not-data-disabled:bg-[color-mix(in_oklab,var(--edge-field)_32%,transparent)]',
    'transition-[background-color,box-shadow,color,scale] duration-feedback',
    'after:absolute after:-inset-x-3 after:-inset-y-2',
    'not-data-disabled:hover:bg-neutral-subtle not-data-disabled:active:scale-[0.96] motion-reduce:not-data-disabled:active:scale-100',
    'focus-visible:ring-3 focus-visible:ring-ring/24 focus-visible:inset-ring-ring',
    'aria-invalid:inset-ring-destructive-border focus-visible:aria-invalid:ring-destructive/16 dark:focus-visible:aria-invalid:ring-destructive/24',
    'data-checked:bg-primary-solid data-checked:text-primary-solid-foreground data-checked:shadow-none data-checked:inset-ring-transparent',
    'not-data-disabled:data-checked:hover:bg-[color-mix(in_oklch,var(--primary-solid),black_8%)]',
    'data-disabled:cursor-not-allowed data-disabled:bg-disabled data-disabled:text-disabled-foreground data-disabled:shadow-none data-disabled:inset-ring-transparent',
    'data-checked:data-disabled:bg-disabled data-checked:data-disabled:text-disabled-foreground',
  ],
  {
    variants: {
      shape: {
        square: [
          'rounded-checkbox',
          'data-indeterminate:bg-primary-solid data-indeterminate:text-primary-solid-foreground data-indeterminate:shadow-none data-indeterminate:inset-ring-transparent',
          'not-data-disabled:data-indeterminate:hover:bg-[color-mix(in_oklch,var(--primary-solid),black_8%)]',
          'data-indeterminate:data-disabled:bg-disabled data-indeterminate:data-disabled:text-disabled-foreground',
        ],
        round: 'rounded-full inset-ring-neutral-border',
      },
    },
    defaultVariants: { shape: 'square' },
  },
);

export type CheckboxOptions<M, R = never> = {
  /** Needed when one view draws more than one checkbox outside a `Field`: a stable name, never a list index. */
  readonly key?: string | undefined;
  /** The kit's props: `checked`, `indeterminate`, `disabled`, `required`, `name`, `value`, `id`, `parent`. */
  readonly props: CheckboxProps;
  readonly onEmit?: { readonly Toggled?: (event: { readonly checked: boolean }) => NoInfer<M> | undefined } | undefined;
  /** Another part's `h.button` to draw the root on, such as a `Field`'s `field.control(h.button)`. */
  readonly element?: Html.Element<M, R, Html.EventsOf<'button'>, HTMLButtonElement, 'button'> | undefined;
};

/**
 * The kit's `Checkbox`, styled. Called as the kit's, minus `view`. It is a headless component, so two in one view
 * each need a `key`. Inside a `CheckboxGroup` it joins the group by `value`. The check draws in; the dash swaps in for
 * `indeterminate`.
 */
export const Checkbox = <M, R = never>(h: Html.H<M>, options: CheckboxOptions<M, R>) => {
  const toggled = options.onEmit?.Toggled;
  return KitCheckbox(h, {
    key: options.key,
    props: options.props,
    onEmit: { Toggled: (event) => toggled?.(event) },
    view: (checkbox) =>
      checkbox
        .root(
          (options.element ?? (h.button as Html.Element<M, R, Html.EventsOf<'button'>, HTMLButtonElement, 'button'>))
            .attr('data-slot', 'checkbox')
            .class(selectionControlVariants({ shape: 'square' })),
        )
        .children(
          checkbox
            .indicator(
              h.span
                .attr('data-slot', 'checkbox-indicator')
                .class('pointer-events-none grid text-current *:col-start-1 *:row-start-1 [&_svg]:size-icon-xs'),
            )
            .children(
              IconSwap(h, { shown: checkbox.indeterminate }).children(Icon(h, IconMinus)),
              DrawnCheck(h, { shown: checkbox.checked && !checkbox.indeterminate }),
            ),
        ),
  });
};
