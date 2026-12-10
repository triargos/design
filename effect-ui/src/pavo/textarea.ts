import type { Html } from 'effect/ui/html';
import type { InputProps } from 'effect/ui/kit';

import { dataAttrs } from './data.ts';

/** A `<textarea>` builder, from the caller's `h.textarea` or a `Field`'s `field.control(h.textarea)`. */
export type TextareaElement<M, R = never> = Html.VoidElement<
  M,
  R,
  Html.EventsOf<'textarea'>,
  HTMLTextAreaElement,
  'textarea'
>;

/**
 * Multi-line text on the field surface (`input.css`); grows with `rows`. Called like the kit's `Input` (the kit has no textarea):
 * the controlled `props.value`, `onUpdate`, and `element` to draw it on a `Field`'s control. Chain `rows`,
 * `placeholder` and classes on the result.
 */
export const Textarea = <M, R = never>(
  h: Html.H<M>,
  options: {
    readonly props: InputProps;
    readonly onUpdate?: ((event: { readonly value: string }) => NoInfer<M> | undefined) | undefined;
    readonly element?: TextareaElement<M, R> | undefined;
  },
) => {
  const { onUpdate } = options;
  const disabled = options.props.disabled === true;
  const textarea = (options.element ?? (h.textarea as TextareaElement<M, R>))
    .attrs(dataAttrs({ slot: 'textarea' }))
    .value(options.props.value)
    .disabled(disabled);
  return onUpdate === undefined || disabled ? textarea : textarea.on('input', ({ value }) => onUpdate({ value }));
};
