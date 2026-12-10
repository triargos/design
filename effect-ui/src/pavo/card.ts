import type { View } from 'effect/ui';
import type { Html } from 'effect/ui/html';

import { cn } from './cn.ts';

// `Card` is one white surface (`--card`, an `--edge` hairline, `shadow-card`) holding `CardHeader`, `CardContent` and
// `CardFooter` directly: no tinted shell around an inset panel, unlike the React kit. A hairline sets the footer off. The React kit tells a part it sits in a card through context; here the part reads it from CSS
// (`in-data-[slot=card]:`), so a `CardContent` or `CardHeader` outside a card restyles itself with no prop.
// `CollapsibleCard` is not ported.

type Classed = { readonly className?: string | undefined };

export type CardIntent = 'neutral' | 'destructive' | 'warning';

const subtleEdge: Record<CardIntent, string> = {
  neutral: '',
  destructive: 'border-(--destructive-border) bg-[color-mix(in_oklch,var(--card),var(--destructive-subtle)_40%)]',
  warning: 'border-(--warning-border) bg-[color-mix(in_oklch,var(--card),var(--warning-subtle)_40%)]',
};

/** `intent` colors the title; `emphasis: 'subtle'` also edges the card in it and warms its white a touch. */
export const Card = <M>(
  h: Html.H<M>,
  options: Classed & {
    readonly intent?: CardIntent | undefined;
    readonly emphasis?: 'ghost' | 'subtle' | undefined;
  } = {},
) => {
  const intent = options.intent ?? 'neutral';
  return h.section
    .attrs({ 'data-slot': 'card', 'data-intent': intent })
    .class(
      cn(
        'group/card flex flex-col overflow-clip rounded-card border border-(--edge) bg-card bg-clip-padding text-card-foreground shadow-card [--outer-inset:0px] [--outer-radius:var(--radius-card)] [--card-pad:var(--radius-card)]',
        options.emphasis === 'subtle' && subtleEdge[intent],
        options.className,
      ),
    );
};

/**
 * Title and description in the builder's children, `actions` at the end. The children land in the title column
 * (`forward`), so `CardHeader(h, { actions: [...] }).children(CardTitle(h).children('…'))` reads like the JSX.
 */
export const CardHeader = <M, const A extends View.Children<M> = []>(
  h: Html.H<M>,
  options: Classed & { readonly actions?: A | undefined } = {},
) => {
  const { actions } = options;
  return h.div
    .class(
      'flex min-w-0 flex-auto flex-col gap-tight',
      'in-data-[slot=card]:py-[calc((var(--spacing-control-sm)-1.5rem)/2)]',
      'in-data-[slot=card]:min-h-control-sm in-data-[slot=card]:justify-center',
    )
    .forward((title) =>
      h.div
        .attr('data-slot', 'card-header')
        .class(
          cn(
            'flex flex-wrap items-center justify-between gap-x-section',
            'gap-y-related px-[calc(var(--spacing-card-text)+var(--spacing-card-inset))] pb-section',
            'in-data-[slot=card]:gap-y-related in-data-[slot=card]:px-(--card-pad) in-data-[slot=card]:pt-(--card-pad) in-data-[slot=card]:pb-0',
            options.className,
          ),
        )
        .children(
          h.div.class('flex min-w-0 flex-auto items-center gap-related').children(title),
          actions !== undefined && h.div.class('flex shrink-0 items-center gap-related').children(actions),
        ),
    );
};

export const CardTitle = <M>(h: Html.H<M>, options: Classed = {}) =>
  h.h2
    .attr('data-slot', 'card-title')
    .class(
      cn(
        'text-heading in-data-[slot=card]:text-subheading',
        'text-balance group-data-[intent=destructive]/card:text-destructive group-data-[intent=warning]/card:text-warning',
        options.className,
      ),
    );

export const CardDescription = <M>(h: Html.H<M>, options: Classed = {}) =>
  h.p
    .attr('data-slot', 'card-description')
    .class(cn('max-w-prose overflow-hidden text-body text-pretty text-muted-foreground', options.className));

/**
 * The card's panel: padded `container`, clipping what it holds to its corners. A part that runs to the edge marks its
 * root `data-edge` and sits in it unpadded.
 */
export const CardContent = <M>(h: Html.H<M>, options: Classed = {}) =>
  h.div.attr('data-slot', 'card-content').class(
    cn(
      'overflow-clip border border-(--edge) bg-card bg-clip-padding p-container shadow-card',
      'has-[>[data-edge]]:p-0',
      'rounded-card',
      // In a card it is the card's body: no surface of its own.
      'in-data-[slot=card]:grow in-data-[slot=card]:rounded-none in-data-[slot=card]:border-0 in-data-[slot=card]:bg-transparent in-data-[slot=card]:shadow-none',
      'in-data-[slot=card]:px-(--card-pad) in-data-[slot=card]:py-container in-data-[slot=card]:has-[>[data-edge]]:p-0',
      options.className,
    ),
  );

/** A band at the end of the card behind a hairline; its children sit in a row at the end (actions). The React kit's fold is not ported. */
export const CardFooter = <M>(h: Html.H<M>, options: Classed = {}) =>
  h.div
    .attr('data-slot', 'card-footer')
    .class(
      cn(
        'flex items-center justify-end gap-related border-t border-(--edge) px-container py-related in-data-[slot=card]:px-(--card-pad) in-data-[slot=card]:py-container',
        options.className,
      ),
    );
