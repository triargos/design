import type { Html } from 'effect/ui/html';
import { Separator as KitSeparator } from 'effect/ui/kit';

import { cn } from './cn.ts';

export const Separator = <M>(
  h: Html.H<M>,
  options: {
    readonly orientation?: 'horizontal' | 'vertical' | undefined;
    readonly className?: string | undefined;
  } = {},
) =>
  KitSeparator(h, { props: { orientation: options.orientation } })
    .attr('data-slot', 'separator')
    .class(
      cn(
        'shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch',
        options.className,
      ),
    );
