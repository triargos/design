import { cva } from 'class-variance-authority';
import type { Html } from 'effect/ui/html';
import { Input as KitInput, type InputElement, type InputProps } from 'effect/ui/kit';

import { cn } from './cn.ts';

/**
 * The field surface, shared by `Input`, `Textarea` and `InputGroup`. `scope` is structural: `self` on the focusable
 * control; `group` on an `InputGroup` wrapper (only its `[data-slot=input-group-control]` drives focus); `within` on any
 * other wrapper whose descendants take focus and carry `aria-invalid`.
 */
export const inputSurfaceVariants = cva(
  [
    'hit-area relative isolate after:-z-1 rounded-(--field-radius) border border-(--field-edge) bg-surface [--field-edge:var(--edge-field)] bg-clip-padding shadow-field [--field-radius:var(--radius-control)] [--outer-radius:var(--field-radius)] dark:bg-[color-mix(in_oklab,var(--edge-field)_32%,transparent)]',
    'before:pointer-events-none before:absolute before:inset-0 before:rounded-[max(0px,calc(var(--field-radius)-1px))] before:shadow-field-edge',
    'transition-[background-color,border-color,box-shadow] duration-feedback outline-none',
    '[--field-seat-pad:calc(var(--spacing-field-inset)-1px)] [--field-text-pad:calc(var(--spacing-item)-1px)]',
  ],
  {
    variants: {
      scope: {
        self: [
          'focus-visible:border-ring focus-visible:shadow-none focus-visible:ring-3 focus-visible:ring-ring/24',
          'aria-expanded:border-ring aria-expanded:shadow-none aria-expanded:ring-3 aria-expanded:ring-ring/24',
          'aria-invalid:[--field-edge:color-mix(in_oklch,var(--destructive)_40%,transparent)]',
          'focus-visible:aria-invalid:border-destructive/64 focus-visible:aria-invalid:ring-destructive/16 dark:focus-visible:aria-invalid:ring-destructive/24',
          'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-64 disabled:shadow-field-flat disabled:before:shadow-none',
          '[&:is([readonly],[data-readonly])]:text-muted-foreground [&:is([readonly],[data-readonly])]:shadow-field-flat',
          '[&:is([readonly],[data-readonly])]:focus-visible:border-(--field-edge) [&:is([readonly],[data-readonly])]:focus-visible:shadow-field-flat [&:is([readonly],[data-readonly])]:focus-visible:ring-0',
        ],
        group: [
          'has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:shadow-none has-[[data-slot=input-group-control]:focus-visible]:ring-3 has-[[data-slot=input-group-control]:focus-visible]:ring-ring/24',
          'has-[[data-slot=input-group-control][aria-expanded=true]]:border-ring has-[[data-slot=input-group-control][aria-expanded=true]]:shadow-none has-[[data-slot=input-group-control][aria-expanded=true]]:ring-3 has-[[data-slot=input-group-control][aria-expanded=true]]:ring-ring/24',
          'has-[[data-slot][aria-invalid=true]]:[--field-edge:color-mix(in_oklch,var(--destructive)_40%,transparent)]',
          'has-[[data-slot][aria-invalid=true]:focus-visible]:border-destructive/64 has-[[data-slot][aria-invalid=true]:focus-visible]:ring-destructive/16 dark:has-[[data-slot][aria-invalid=true]:focus-visible]:ring-destructive/24',
          'has-[[data-slot=input-group-control]:disabled]:opacity-64 has-[[data-slot=input-group-control]:disabled]:shadow-field-flat has-[[data-slot=input-group-control]:disabled]:before:shadow-none',
          'has-[[data-slot=input-group-control]:is([readonly],[data-readonly])]:text-muted-foreground has-[[data-slot=input-group-control]:is([readonly],[data-readonly])]:shadow-field-flat',
          'has-[[data-slot=input-group-control]:is([readonly],[data-readonly]):focus-visible]:border-(--field-edge) has-[[data-slot=input-group-control]:is([readonly],[data-readonly]):focus-visible]:shadow-field-flat has-[[data-slot=input-group-control]:is([readonly],[data-readonly]):focus-visible]:ring-0',
        ],
        within: [
          'focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/24 focus-within:shadow-none',
          'has-aria-invalid:[--field-edge:color-mix(in_oklch,var(--destructive)_40%,transparent)]',
          'focus-within:has-aria-invalid:border-destructive/64 focus-within:has-aria-invalid:ring-destructive/16 dark:focus-within:has-aria-invalid:ring-destructive/24',
          'aria-invalid:[--field-edge:color-mix(in_oklch,var(--destructive)_40%,transparent)]',
          'focus-within:aria-invalid:border-destructive/64 focus-within:aria-invalid:ring-destructive/16 dark:focus-within:aria-invalid:ring-destructive/24',
          'has-[[readonly],[data-readonly]]:text-muted-foreground has-[[readonly],[data-readonly]]:shadow-field-flat',
          'has-[[readonly],[data-readonly]]:focus-within:border-(--field-edge) has-[[readonly],[data-readonly]]:focus-within:shadow-field-flat has-[[readonly],[data-readonly]]:focus-within:ring-0',
          'has-disabled:opacity-64 has-disabled:shadow-field-flat has-disabled:before:shadow-none',
          'data-disabled:cursor-not-allowed data-disabled:opacity-64 data-disabled:shadow-field-flat data-disabled:before:shadow-none',
        ],
      },
    },
    defaultVariants: { scope: 'self' },
  },
);

export type InputOptions<M, R = never> = {
  /** The kit's props: the controlled `value`, `disabled`. */
  readonly props: InputProps;
  /** The message an edit sends, from the value left in the field. */
  readonly onUpdate?: ((event: { readonly value: string }) => NoInfer<M> | undefined) | undefined;
  /** Another part's `h.input` to draw on, such as a `Field`'s `field.control(h.input)`. */
  readonly element?: InputElement<M, R> | undefined;
  /** `ghost`: reads as text in a row of editable values; shows as the field on hover and focus. */
  readonly emphasis?: 'raised' | 'ghost' | undefined;
  /** Classes for the field surface (size, layout, padding, font). Chained classes land on the `<input>`. */
  readonly className?: string | undefined;
};

/**
 * The kit's `Input` on Pavo's field surface. Called as the kit's; chain the input's own attributes on the result, they
 * land on the `<input>` inside the surface: `Input(h, { props: { value }, onUpdate }).attrs({ placeholder, type })`.
 *
 * The surface is a `<label>`, so a click on its padding focuses the input without a mount. It holds no text, so it adds
 * nothing to the input's name: name it with a `Field`'s label or an `aria-label`.
 */
export const Input = <M, R = never>(h: Html.H<M>, options: InputOptions<M, R>) =>
  KitInput(h, {
    element: (options.element ?? (h.input as InputElement<M, R>))
      .attr('data-slot', 'input-control')
      .class(
        'h-full w-full min-w-0 flex-1 bg-transparent p-0 outline-none placeholder:text-faint-foreground disabled:cursor-not-allowed',
        '[&[type=file]]:h-auto [&[type=file]]:p-px [&[type=file]]:cursor-pointer [&[type=file]]:text-muted-foreground [&[type=file]]:[--outer-inset:var(--spacing-field-inset)]',
        'file:me-related file:h-field-seat file:cursor-pointer file:rounded-inner file:border-0 file:bg-(--neutral-subtle) file:px-(--field-chip-pad-x) file:text-control file:font-medium file:text-(--neutral-subtle-foreground) file:transition-colors file:duration-feedback hover:file:bg-[color-mix(in_oklch,var(--neutral-subtle),var(--neutral)_8%)]',
      ),
    props: options.props,
    onUpdate: options.onUpdate,
  }).forward((control) =>
    h.label
      .attr('data-slot', 'input')
      .class(
        cn(
          inputSurfaceVariants({ scope: 'within' }),
          'flex h-control w-full min-w-0 cursor-text items-center px-(--field-text-pad) text-control max-md:text-[1rem]',
          'has-[[type=file]]:cursor-pointer has-[[type=file]]:pl-[calc(var(--field-seat-pad)-1px)]',
          options.emphasis === 'ghost' &&
            'not-hover:not-focus-within:not-has-aria-invalid:border-transparent not-hover:not-focus-within:not-has-aria-invalid:bg-transparent not-hover:not-focus-within:not-has-aria-invalid:shadow-none not-hover:not-focus-within:not-has-aria-invalid:before:shadow-none',
          options.className,
        ),
      )
      .children(control),
  );
