import type { Html } from 'effect/ui/html';

import { cn } from './cn.ts';
import { inputSurfaceVariants } from './input.ts';

/**
 * Multi-line text on the field surface; grows with `rows`. The value is controlled: pass it and store what `onUpdate`
 * reports. Chain attributes (`id`, `rows`, `placeholder`) on the result.
 */
export const Textarea = <M>(
  h: Html.H<M>,
  options: {
    readonly value: string;
    readonly onUpdate?: ((value: string) => M | undefined) | undefined;
    readonly disabled?: boolean | undefined;
    readonly className?: string | undefined;
  },
) => {
  const { onUpdate } = options;
  const textarea = h.textarea
    .attr('data-slot', 'textarea')
    .class(
      cn(
        inputSurfaceVariants(),
        '[--field-radius:var(--radius-area)]',
        'flex min-h-(--textarea-min-height) w-full px-(--field-text-pad) py-field-pad-y text-control outline-none placeholder:text-faint-foreground disabled:cursor-not-allowed max-md:text-[1rem]',
        options.className,
      ),
    )
    .value(options.value)
    .disabled(options.disabled === true);
  return onUpdate === undefined ? textarea : textarea.on('input', ({ value }) => onUpdate(value));
};
