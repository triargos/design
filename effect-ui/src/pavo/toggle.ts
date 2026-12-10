import type { Html } from 'effect/ui/html';
import { Toggle as KitToggle } from 'effect/ui/kit';

import { type ButtonSize, buttonVariants } from './button.ts';
import { cn } from './cn.ts';

/**
 * A button that stays pressed: a filter, a mark, a flag. A neutral ghost; pressed, a quiet fill one step deeper than
 * hover. The Model owns `pressed`; store what `onToggle` reports.
 */
export const Toggle = <M>(
  h: Html.H<M>,
  options: {
    readonly pressed: boolean;
    readonly onToggle?: ((pressed: boolean) => M | undefined) | undefined;
    readonly disabled?: boolean | undefined;
    readonly size?: ButtonSize | undefined;
    readonly className?: string | undefined;
  },
) => {
  const size = options.size ?? 'default';
  const { onToggle } = options;
  return KitToggle(h, {
    props: { pressed: options.pressed, disabled: options.disabled },
    onToggle: onToggle === undefined ? undefined : ({ pressed }) => onToggle(pressed),
  })
    .attrs({ 'data-slot': 'toggle', 'data-size': size })
    .class(
      buttonVariants({
        emphasis: 'ghost',
        size,
        className: cn(
          'data-pressed:bg-[color-mix(in_oklch,var(--intent-subtle),var(--intent)_8%)] data-pressed:hover:bg-[color-mix(in_oklch,var(--intent-subtle),var(--intent)_8%)] data-pressed:disabled:bg-disabled',
          options.className,
        ),
      }),
    );
};
