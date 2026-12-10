import { cva } from 'class-variance-authority';
import type { Html } from 'effect/ui/html';

import { cn } from './cn.ts';
import { dataColorStyle, type Intent } from './intent.ts';

const statusDotVariants = cva('inline-flex size-2 shrink-0 rounded-full', {
  variants: {
    intent: {
      neutral: 'bg-faint-foreground',
      primary: 'bg-primary-solid',
      info: 'bg-info',
      success: 'bg-success',
      warning: 'bg-warning',
      destructive: 'bg-destructive',
    } satisfies Record<Intent, string>,
  },
  defaultVariants: { intent: 'neutral' },
});

/** A state in one dot, next to a label that names it; the dot alone is decorative. */
export const StatusDot = <M>(
  h: Html.H<M>,
  options: { readonly className?: string | undefined } & (
    | { readonly intent?: Intent | undefined; readonly color?: undefined }
    | { readonly color: string; readonly intent?: undefined }
  ) = {},
) =>
  h.span
    .attrs({ 'aria-hidden': 'true', 'data-slot': 'status-dot' })
    .class(
      cn(
        statusDotVariants({ intent: options.color === undefined ? options.intent : null }),
        options.color !== undefined && 'bg-(--data-color)',
        options.className,
      ),
    )
    .style(options.color === undefined ? {} : dataColorStyle(options.color));
