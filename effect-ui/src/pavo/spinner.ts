import type { Html } from 'effect/ui/html';

import { cn } from './cn.ts';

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
 * announces itself (`Button` sets `aria-busy`). The React kit animates with SMIL; effect/ui has no `<animate>` tag, so the
 * arc runs on the `pavo-spinner-*` keyframes in `styles.css`. Reduced motion: a still arc.
 */
export const Spinner = <M>(
  h: Html.H<M>,
  options: { readonly size?: number | undefined; readonly className?: string | undefined } = {},
) => {
  const size = String(options.size ?? 20);
  return h.svg
    .attrs({
      xmlns: 'http://www.w3.org/2000/svg',
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      stroke: 'currentColor',
      'aria-hidden': 'true',
      'data-slot': 'spinner',
    })
    .class(cn('shrink-0', options.className))
    .children(
      h.circle
        .attrs({ ...ring, 'stroke-dasharray': '42 150', transform: 'rotate(-90 12 12)' })
        .class('motion-safe:hidden'),
      h.circle.attrs(ring).class('pavo-spinner-arc motion-reduce:hidden'),
      h.circle.attrs({ ...ring, opacity: '0.1' }),
    );
};
