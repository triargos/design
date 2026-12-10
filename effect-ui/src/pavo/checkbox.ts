import { cva } from 'class-variance-authority';
import type { Html } from 'effect/ui/html';
import { Checkbox as KitCheckbox } from 'effect/ui/kit';

import { cn } from './cn.ts';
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

export type CheckboxOptions<M> = {
  /** Needed when one view draws more than one checkbox: a stable name, never a list index. */
  readonly key?: string | undefined;
  readonly checked: boolean;
  readonly indeterminate?: boolean | undefined;
  readonly onToggle?: ((checked: boolean) => M | undefined) | undefined;
  readonly disabled?: boolean | undefined;
  readonly readOnly?: boolean | undefined;
  readonly required?: boolean | undefined;
  readonly name?: string | undefined;
  readonly value?: string | undefined;
  /** The root's id, for a `FieldLabel` `for` it. */
  readonly id?: string | undefined;
  /** Attributes for the root button: `aria-label`, `aria-invalid`, `aria-describedby`. */
  readonly attrs?: Readonly<Record<string, string | undefined>> | undefined;
  readonly className?: string | undefined;
};

/**
 * The kit's `Checkbox` (a headless component: it gets an instance, so give each one in a view a `key`), drawn as Pavo's.
 * The check draws in, the dash swaps in for `indeterminate`.
 */
export const Checkbox = <M>(h: Html.H<M>, options: CheckboxOptions<M>) => {
  const { onToggle } = options;
  return KitCheckbox(h, {
    key: options.key,
    props: {
      checked: options.checked,
      indeterminate: options.indeterminate,
      disabled: options.disabled,
      readOnly: options.readOnly,
      required: options.required,
      name: options.name,
      value: options.value,
      id: options.id,
    },
    onEmit: { Toggled: ({ checked }) => onToggle?.(checked) },
    view: (checkbox) =>
      checkbox
        .root(
          h.button
            .attr('data-slot', 'checkbox')
            .attrs(options.attrs ?? {})
            .class(cn(selectionControlVariants({ shape: 'square' }), options.className)),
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
