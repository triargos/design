import type { Html } from 'effect/ui/html';

import { dataAttrs } from './data.ts';
import { dataColorStyle, type Intent } from './intent.ts';

/** A state in one dot, next to a label that names it; the dot alone is decorative. Styles: `status-dot.css`. */
export const StatusDot = <M>(
  h: Html.H<M>,
  options:
    | { readonly intent?: Intent | undefined; readonly color?: undefined }
    | { readonly color: string; readonly intent?: undefined } = {},
) =>
  h.span
    .attrs({
      'aria-hidden': 'true',
      ...dataAttrs({
        slot: 'status-dot',
        intent: options.color === undefined ? (options.intent ?? 'neutral') : 'data',
      }),
    })
    .style(options.color === undefined ? {} : dataColorStyle(options.color));
