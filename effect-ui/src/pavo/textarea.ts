import type { Html } from 'effect/ui/html';
import type { InputProps } from 'effect/ui/kit';

import { cn } from './cn.ts';
import { inputSurfaceVariants } from './input.ts';

/** A `<textarea>` builder, from the caller's `h.textarea` or a `Field`'s `field.control(h.textarea)`. */
export type TextareaElement<M, R = never> = Html.VoidElement<
  M,
  R,
  Html.EventsOf<'textarea'>,
  HTMLTextAreaElement,
  'textarea'
>;

/**
 * Multi-line text on the field surface; grows with `rows`. Called like the kit's `Input` (the kit has no textarea):
 * the controlled `props.value`, `onUpdate`, and `element` to draw it on a `Field`'s control. Chain `rows`,
 * `placeholder` on the result.
 */
export const Textarea = <M, R = never>(
  h: Html.H<M>,
  options: {
    readonly props: InputProps;
    readonly onUpdate?: ((event: { readonly value: string }) => NoInfer<M> | undefined) | undefined;
    readonly element?: TextareaElement<M, R> | undefined;
    readonly className?: string | undefined;
  },
) => {
  const { onUpdate } = options;
  const disabled = options.props.disabled === true;
  const textarea = (options.element ?? (h.textarea as TextareaElement<M, R>))
    .attr('data-slot', 'textarea')
    .class(
      cn(
        inputSurfaceVariants(),
        '[--field-radius:var(--radius-area)]',
        'flex min-h-(--textarea-min-height) w-full px-(--field-text-pad) py-field-pad-y text-control outline-none placeholder:text-faint-foreground disabled:cursor-not-allowed max-md:text-[1rem]',
        options.className,
      ),
    )
    .value(options.props.value)
    .disabled(disabled);
  return onUpdate === undefined || disabled ? textarea : textarea.on('input', ({ value }) => onUpdate({ value }));
};
