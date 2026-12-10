import type { Html } from 'effect/ui/html';

import { cn } from './cn.ts';

/**
 * One icon of a swap: icons share a grid cell, the one that shows is `shown`. In from 25% and blurred, out the same way.
 * CSS transitions, so a quick toggle reverses from where it is. Reduced motion: a cross-fade.
 */
export const IconSwap = <M>(
  h: Html.H<M>,
  options: { readonly shown: boolean; readonly className?: string | undefined },
) =>
  h.span
    .attr('data-slot', 'icon-swap')
    .class(
      cn(
        'grid transition-[opacity,scale,filter,visibility] duration-press ease-spring motion-reduce:duration-enter motion-reduce:ease-enter',
        !options.shown && 'invisible scale-25 opacity-0 blur-xs motion-reduce:scale-100 motion-reduce:blur-none',
        options.className,
      ),
    );

/** A check that swaps in like any icon and draws its stroke from the short arm to the long one. */
export const DrawnCheck = <M>(
  h: Html.H<M>,
  options: { readonly shown: boolean; readonly className?: string | undefined },
) =>
  IconSwap(h, options).children(
    h.svg
      .attrs({
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true',
      })
      .class('tabler-icon')
      .children(
        h.path
          .attrs({ d: 'M4 12l5 5L20 6', pathLength: '1' })
          .class(
            'transition-[stroke-dashoffset] [stroke-dasharray:1] motion-reduce:[stroke-dashoffset:0]',
            options.shown ? 'delay-60 duration-press ease-enter' : 'delay-300 duration-0 [stroke-dashoffset:1]',
          ),
      ),
  );
