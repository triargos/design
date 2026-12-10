import type { Html } from 'effect/ui/html';

import { cn } from './cn.ts';

export const Kbd = <M>(h: Html.H<M>, options: { readonly className?: string | undefined } = {}) =>
  h.kbd
    .attr('data-slot', 'kbd')
    .class(
      cn(
        "pointer-events-none inline-flex h-control-2xs w-fit min-w-control-2xs items-center justify-center gap-tight rounded-control-xs bg-muted px-(--kbd-pad-x) font-sans text-caption font-medium text-muted-foreground select-none [&_svg:not([class*='size-'])]:size-icon-xs",
        options.className,
      ),
    );

export const KbdGroup = <M>(h: Html.H<M>, options: { readonly className?: string | undefined } = {}) =>
  h.kbd.attr('data-slot', 'kbd-group').class(cn('inline-flex items-center gap-tight', options.className));
