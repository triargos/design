import type { Html } from 'effect/ui/html';

import { dataAttrs } from './data.ts';

// The React kit staggers the parts in with Framer Motion; here each direct child rises in on CSS (`empty.css`), 100ms
// after the one before. The size the React parts read from context they read from the root's `data-size`.

export type EmptySize = 'default' | 'sm';

/**
 * Nothing to show, or something failed: `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, `EmptyContent` (the next
 * step), centered. A failure is an `Empty` with `role="alert"` and an icon.
 */
export const Empty = <M>(
  h: Html.H<M>,
  options: { readonly size?: EmptySize | undefined; readonly bordered?: boolean | undefined } = {},
) => h.div.attrs(dataAttrs({ slot: 'empty', edge: true, size: options.size ?? 'default', bordered: options.bordered }));

/** Three cards stacked front to back, fanning out when the empty is hovered. */
const SkeletonStack = <M>(h: Html.H<M>) =>
  h.div
    .attrs(dataAttrs({ slot: 'empty-stack' }))
    .children(
      h.div.attrs(dataAttrs({ slot: 'empty-stack-card', depth: 2 })),
      h.div.attrs(dataAttrs({ slot: 'empty-stack-card', depth: 1 })),
      h.div
        .attrs(dataAttrs({ slot: 'empty-stack-card', depth: 0 }))
        .children(
          h.div.attrs(dataAttrs({ slot: 'empty-stack-avatar' })),
          h.div
            .attrs(dataAttrs({ slot: 'empty-stack-lines' }))
            .children(
              h.div.attrs(dataAttrs({ slot: 'empty-stack-line' })),
              h.div.attrs(dataAttrs({ slot: 'empty-stack-line' })),
            ),
        ),
    );

/** `skeleton` (default): three cards stacked front to back, fanning out on hover. `icon`: chain the icon as a child. */
export const EmptyMedia = <M>(h: Html.H<M>, options: { readonly variant?: 'skeleton' | 'icon' | undefined } = {}) => {
  const variant = options.variant ?? 'skeleton';
  const media = h.div.attrs({ 'aria-hidden': 'true', ...dataAttrs({ slot: 'empty-media', variant }) });
  return variant === 'skeleton' ? media.children(SkeletonStack(h)) : media;
};

/** A `sm` empty sits under a heading, so its title takes the step under it. */
export const EmptyTitle = <M>(h: Html.H<M>) => h.div.attrs(dataAttrs({ slot: 'empty-title' }));

export const EmptyDescription = <M>(h: Html.H<M>) => h.p.attrs(dataAttrs({ slot: 'empty-description' }));

/** The next step: one or two buttons. */
export const EmptyContent = <M>(h: Html.H<M>) => h.div.attrs(dataAttrs({ slot: 'empty-content' }));
