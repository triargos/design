import { cva } from 'class-variance-authority';
import type { Html } from 'effect/ui/html';

import { cn } from './cn.ts';
import { dataColorStyle, type Emphasis, type Intent, intentVariants } from './intent.ts';

const badgeShape = cva(
  'inline-flex shrink-0 items-center justify-center gap-tight font-medium whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-ring/24',
  {
    variants: {
      size: {
        default: "h-(--badge-height) px-(--badge-pad-x) text-caption [&_svg:not([class*='size-'])]:size-icon-sm",
        sm: "h-(--badge-height-sm) px-(--badge-pad-x-sm) text-caption [&_svg:not([class*='size-'])]:size-icon-xs",
      },
      shape: {
        rounded: 'rounded-control-sm',
        pill: 'rounded-full',
      },
    },
  },
);

export type BadgeOptions = {
  readonly emphasis?: Extract<Emphasis, 'solid' | 'subtle' | 'outline'> | undefined;
  readonly size?: 'default' | 'sm' | undefined;
  readonly shape?: 'rounded' | 'pill' | undefined;
  readonly className?: string | undefined;
} & (
  | { readonly intent?: Intent | undefined; readonly color?: undefined }
  | {
      /** A color from data (an organization's category color): any CSS color or `var(--category-N)`. */
      readonly color: string;
      readonly intent?: undefined;
    }
);

const badgeClass = (options: BadgeOptions, interactive: boolean) =>
  cn(
    intentVariants({
      intent: options.color === undefined ? (options.intent ?? 'neutral') : 'data',
      emphasis: options.emphasis ?? 'subtle',
      interactive,
    }),
    badgeShape({ size: options.size ?? 'default', shape: options.shape ?? 'rounded' }),
    options.className,
  );

/** A label for a state or a count, `subtle` by default; `shape: 'pill'` for a count or a filter chip. */
export const Badge = <M>(h: Html.H<M>, options: BadgeOptions = {}) =>
  h.span
    .attr('data-slot', 'badge')
    .class(badgeClass(options, false))
    .style(options.color === undefined ? {} : dataColorStyle(options.color));

/** A link badge: takes the hover fill and the focus ring a static badge leaves out. */
export const BadgeLink = <M>(h: Html.H<M>, options: BadgeOptions & { readonly href: string }) =>
  h.a
    .attrs({ href: options.href, 'data-slot': 'badge' })
    .class(badgeClass(options, true))
    .style(options.color === undefined ? {} : dataColorStyle(options.color));
