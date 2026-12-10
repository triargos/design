import type { Html } from 'effect/ui/html';

import { dataAttrs } from './data.ts';
import { dataColorStyle, type Emphasis, type Intent } from './intent.ts';

// Styles: `badge.css`.

export type BadgeOptions = {
  readonly emphasis?: Extract<Emphasis, 'solid' | 'subtle' | 'outline'> | undefined;
  readonly size?: 'default' | 'sm' | undefined;
  readonly shape?: 'rounded' | 'pill' | undefined;
} & (
  | { readonly intent?: Intent | undefined; readonly color?: undefined }
  | {
      /** A color from data (an organization's category color): any CSS color or `var(--category-N)`. */
      readonly color: string;
      readonly intent?: undefined;
    }
);

const badgeAttrs = (options: BadgeOptions) =>
  dataAttrs({
    slot: 'badge',
    intent: options.color === undefined ? (options.intent ?? 'neutral') : 'data',
    emphasis: options.emphasis ?? 'subtle',
    size: options.size ?? 'default',
    shape: options.shape ?? 'rounded',
  });

/** A label for a state or a count, `subtle` by default; `shape: 'pill'` for a count or a filter chip. */
export const Badge = <M>(h: Html.H<M>, options: BadgeOptions = {}) =>
  h.span.attrs(badgeAttrs(options)).style(options.color === undefined ? {} : dataColorStyle(options.color));

/** A link badge: takes the hover fill and the focus ring a static badge leaves out. */
export const BadgeLink = <M>(h: Html.H<M>, options: BadgeOptions & { readonly href: string }) =>
  h.a
    .attrs({ href: options.href, ...badgeAttrs(options) })
    .style(options.color === undefined ? {} : dataColorStyle(options.color));
