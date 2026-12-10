import type { View } from 'effect/ui';
import type { Html } from 'effect/ui/html';

import { cn } from './cn.ts';

// `Card` is the shell: a light `--card-shell` frame (the theme's `--shell` lifted halfway to `--card`, edged by a
// hairline) padded `card-inset`, around `CardHeader`, one `CardContent` panel and
// `CardFooter`. The React kit tells a part it sits in a card through context; here the part reads it from CSS
// (`in-data-[slot=card]:`), so a `CardContent` or `CardHeader` outside a card restyles itself with no prop.
// `CollapsibleCard` is not ported.

type Classed = { readonly className?: string | undefined };

export type CardIntent = 'neutral' | 'destructive' | 'warning';

const subtleShell: Record<CardIntent, string> = {
  neutral: '[--card-shell:color-mix(in_oklch,var(--shell),var(--card)_55%)]',
  destructive: '[--card-shell:var(--destructive-subtle)]',
  warning: '[--card-shell:var(--warning-subtle)]',
};

/** `intent` colors the title; `emphasis: 'subtle'` also tints the shell in it. */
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
        'group/card flex flex-col rounded-card border border-(--edge) bg-(--card-shell) bg-clip-padding p-card-inset [--outer-inset:var(--spacing-card-inset)] [--outer-radius:var(--radius-card)]',
        options.emphasis === 'subtle' ? subtleShell[intent] : subtleShell.neutral,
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
    )
    .forward((title) =>
      h.div
        .attr('data-slot', 'card-header')
        .class(
          cn(
            'flex flex-wrap items-center justify-between gap-x-section',
            'gap-y-related px-[calc(var(--spacing-card-text)+var(--spacing-card-inset))] pb-section',
            'in-data-[slot=card]:mb-card-inset in-data-[slot=card]:gap-y-0 in-data-[slot=card]:px-card-text in-data-[slot=card]:py-card-band',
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
  h.div
    .attr('data-slot', 'card-content')
    .class(
      cn(
        'overflow-clip border border-(--edge) bg-card bg-clip-padding p-container shadow-card',
        'has-[>[data-edge]]:p-0',
        'rounded-card in-data-[slot=card]:grow in-data-[slot=card]:rounded-inner',
        options.className,
      ),
    );

/** A band at the end of the card; its children sit in a row at the end (actions). The React kit's fold is not ported. */
export const CardFooter = <M>(h: Html.H<M>, options: Classed = {}) =>
  h.div
    .attr('data-slot', 'card-footer')
    .class(
      cn(
        'mt-[calc(var(--spacing-card-band)+var(--spacing-card-inset))] mb-card-band flex h-control-sm items-center justify-end gap-related px-card-text',
        options.className,
      ),
    );
