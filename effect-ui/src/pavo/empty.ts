import { cva } from 'class-variance-authority';
import type { Html } from 'effect/ui/html';

import { cn } from './cn.ts';

// The React kit staggers the parts in with Framer Motion; here each direct child rises in on CSS (tw-animate-css),
// 100ms after the one before. The size the React parts read from context is an option on each part.

export type EmptySize = 'default' | 'sm';

type Classed = { readonly className?: string | undefined };
type Sized = { readonly size?: EmptySize | undefined };

const emptyVariants = cva('group/empty flex min-w-0 flex-1 flex-col items-center justify-center text-center', {
  variants: {
    size: {
      default: 'px-(--empty-pad-x) py-(--empty-pad-y)',
      sm: 'px-(--empty-pad-x-sm) py-(--empty-pad-y-sm)',
    },
    bordered: {
      true: 'rounded-card border border-dashed border-border',
      false: '',
    },
  },
  defaultVariants: { size: 'default', bordered: false },
});

const rise = [
  'motion-safe:*:animate-in motion-safe:*:fade-in motion-safe:*:slide-in-from-bottom-1.5 motion-safe:*:fill-mode-both motion-safe:*:duration-300 motion-safe:*:ease-enter',
  'motion-safe:[&>*:nth-child(2)]:delay-100 motion-safe:[&>*:nth-child(3)]:delay-200 motion-safe:[&>*:nth-child(4)]:delay-300',
];

/**
 * Nothing to show, or something failed: `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, `EmptyContent` (the next
 * step), centered. A failure is an `Empty` with `role="alert"` and an icon.
 */
export const Empty = <M>(h: Html.H<M>, options: Classed & Sized & { readonly bordered?: boolean | undefined } = {}) =>
  h.div
    .attrs({ 'data-slot': 'empty', 'data-edge': '', 'data-size': options.size ?? 'default' })
    .class(cn(emptyVariants({ size: options.size, bordered: options.bordered }), rise, options.className));

const emptyMediaVariants = cva('flex shrink-0 items-center justify-center', {
  variants: {
    variant: {
      skeleton: 'mb-section w-full',
      icon: "mb-section size-control-lg rounded-control-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-icon-lg",
    },
  },
  defaultVariants: { variant: 'skeleton' },
});

const SkeletonStack = <M>(h: Html.H<M>) =>
  h.div
    .class('relative h-18 w-40')
    .children(
      h.div.class(
        'absolute inset-x-0 bottom-4 h-14 scale-x-[0.84] rounded-block border border-(--edge-field) bg-clip-padding bg-[color-mix(in_oklch,var(--card),var(--foreground)_9%)] shadow-field transition-transform duration-move ease-move group-hover/empty:-translate-y-2 motion-reduce:transition-none dark:bg-[color-mix(in_oklch,var(--card),var(--foreground)_4%)]',
      ),
      h.div.class(
        'absolute inset-x-0 bottom-2 h-14 scale-x-[0.92] rounded-block border border-(--edge-field) bg-clip-padding bg-[color-mix(in_oklch,var(--card),var(--foreground)_4.5%)] shadow-field transition-transform duration-move ease-move group-hover/empty:-translate-y-1 motion-reduce:transition-none dark:bg-[color-mix(in_oklch,var(--card),var(--foreground)_7%)]',
      ),
      h.div
        .class(
          'absolute inset-x-0 bottom-0 flex h-14 items-center gap-related rounded-block border border-(--edge-field) bg-card bg-clip-padding px-item shadow-field dark:bg-[color-mix(in_oklch,var(--card),var(--foreground)_10%)]',
        )
        .children(
          h.div.class('size-7 shrink-0 rounded-full bg-foreground/12 dark:bg-foreground/15'),
          h.div
            .class('flex flex-1 flex-col gap-icon-gap')
            .children(
              h.div.class('h-2.5 w-3/4 rounded-full bg-foreground/8 dark:bg-foreground/10'),
              h.div.class('h-2.5 w-1/2 rounded-full bg-foreground/8 dark:bg-foreground/10'),
            ),
        ),
    );

/** `skeleton` (default): three cards stacked front to back, fanning out on hover. `icon`: chain the icon as a child. */
export const EmptyMedia = <M>(
  h: Html.H<M>,
  options: Classed & { readonly variant?: 'skeleton' | 'icon' | undefined } = {},
) => {
  const variant = options.variant ?? 'skeleton';
  const media = h.div
    .attrs({ 'aria-hidden': 'true', 'data-slot': 'empty-media', 'data-variant': variant })
    .class(cn(emptyMediaVariants({ variant }), options.className));
  return variant === 'skeleton' ? media.children(SkeletonStack(h)) : media;
};

/** A `sm` empty sits under a heading, so its title takes the step under it. */
export const EmptyTitle = <M>(h: Html.H<M>, options: Classed & Sized = {}) =>
  h.div
    .attr('data-slot', 'empty-title')
    .class(cn('text-balance', options.size === 'sm' ? 'text-subheading' : 'text-heading', options.className));

export const EmptyDescription = <M>(h: Html.H<M>, options: Classed = {}) =>
  h.p
    .attr('data-slot', 'empty-description')
    .class(
      cn(
        'mt-tight max-w-sm text-body text-balance text-muted-foreground',
        '[&>a]:font-medium [&>a]:text-foreground [&>a]:underline [&>a]:underline-offset-4',
        options.className,
      ),
    );

/** The next step: one or two buttons. */
export const EmptyContent = <M>(h: Html.H<M>, options: Classed & Sized = {}) =>
  h.div
    .attr('data-slot', 'empty-content')
    .class(
      cn(
        'flex min-w-0 flex-wrap items-center justify-center gap-related',
        options.size === 'sm' ? 'mt-section' : 'mt-[calc(var(--spacing-section)+var(--spacing-related))]',
        options.className,
      ),
    );
