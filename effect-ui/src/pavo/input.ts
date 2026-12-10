import type { Html } from 'effect/ui/html';
import { Input as KitInput, type InputElement, type InputProps } from 'effect/ui/kit';

import { dataAttrs } from './data.ts';

// Styles: `input.css`, which also holds the field surface `Textarea` shares.

export type InputOptions<M, R = never> = {
  /** The kit's props: the controlled `value`, `disabled`. */
  readonly props: InputProps;
  /** The message an edit sends, from the value left in the field. */
  readonly onUpdate?: ((event: { readonly value: string }) => NoInfer<M> | undefined) | undefined;
  /** Another part's `h.input` to draw on, such as a `Field`'s `field.control(h.input)`. */
  readonly element?: InputElement<M, R> | undefined;
  /** `ghost`: reads as text in a row of editable values; shows as the field on hover and focus. */
  readonly emphasis?: 'raised' | 'ghost' | undefined;
  /**
   * Classes for the surface (width, height, font). The one `className` in Pavo: the chain lands on the `<input>`, so
   * the surface around it takes its classes here.
   */
  readonly className?: string | undefined;
};

/**
 * The kit's `Input` on Pavo's field surface. Chain the input's own attributes on the result, they land on the `<input>`
 * inside the surface: `Input(h, { props: { value }, onUpdate }).attrs({ placeholder, type })`.
 *
 * The surface is a `<label>`, so a click on its padding focuses the input without a mount. It holds no text, so it adds
 * nothing to the input's name: name it with a `Field`'s label or an `aria-label`.
 */
export const Input = <M, R = never>(h: Html.H<M>, options: InputOptions<M, R>) =>
  KitInput(h, {
    element: (options.element ?? (h.input as InputElement<M, R>)).attrs(dataAttrs({ slot: 'input-control' })),
    props: options.props,
    onUpdate: options.onUpdate,
  }).forward((control) =>
    h.label
      .attrs(dataAttrs({ slot: 'input', emphasis: options.emphasis ?? 'raised' }))
      .class(options.className ?? '')
      .children(control),
  );
