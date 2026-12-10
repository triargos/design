import type { Html } from 'effect/ui/html';

import { dataAttrs } from './data.ts';

const ring = {
  cx: '12',
  cy: '12',
  r: '9.5',
  fill: 'none',
  'stroke-width': '2',
  'stroke-linecap': 'round',
} as const;

/**
 * A growing arc on a faint track, in `currentColor` (from Cloudflare Kumo's `Loader`, MIT). Decorative: the busy element
 * announces itself (`PendingButton` sets `aria-busy`). The React kit animates with SMIL; effect/ui has no `<animate>`
 * tag, so the arc runs on keyframes (`spinner.css`). Reduced motion: a still arc. `size` is in pixels; a `size-*` class
 * chained on the result wins.
 */
export const Spinner = <M>(h: Html.H<M>, options: { readonly size?: number | undefined } = {}) => {
  const size = String(options.size ?? 20);
  return h.svg
    .attrs({
      xmlns: 'http://www.w3.org/2000/svg',
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      stroke: 'currentColor',
      'aria-hidden': 'true',
      ...dataAttrs({ slot: 'spinner' }),
    })
    .children(
      h.circle.attrs({
        ...ring,
        'stroke-dasharray': '42 150',
        transform: 'rotate(-90 12 12)',
        ...dataAttrs({ slot: 'spinner-still' }),
      }),
      h.circle.attrs({ ...ring, ...dataAttrs({ slot: 'spinner-arc' }) }),
      h.circle.attrs({ ...ring, opacity: '0.1' }),
    );
};
