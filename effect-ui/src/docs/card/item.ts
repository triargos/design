import type { View } from 'effect/ui';
import type { Html } from 'effect/ui/html';

import { Icon, IconChevronRight } from '../../pavo/index.ts';

// `Item` is not ported to Pavo yet: the card examples draw its rows with plain elements and the React kit's classes
// (`components/ui/item.tsx`). Only what the examples use: a static list, no columns, no fold.

/**
 * Rows that run to the card's edge, hairlines between them: put it straight in a `CardContent`, no class. `item` draws
 * one row's `Item`; `itemKey` keys it.
 */
export const ItemList = <M, T>(
  h: Html.H<M>,
  options: {
    readonly items: ReadonlyArray<T>;
    readonly itemKey: (item: T) => string;
    readonly item: (item: T) => View.Content<M>;
  },
) =>
  h.div.attrs({ 'data-slot': 'item-list', 'data-edge': '' }).children(
    h.div.attrs({ role: 'list' }).children(
      options.items.map((item, index) =>
        h.div
          .key(options.itemKey(item))
          .attrs({ role: 'listitem', 'data-slot': 'item-list-row' })
          .class(
            'relative after:absolute after:inset-x-item after:bottom-0 after:h-px after:bg-border-subtle',
            index === options.items.length - 1 && 'after:opacity-0',
          )
          .children(options.item(item)),
      ),
    ),
  );

const itemClass =
  'group/item flex w-full flex-wrap items-center gap-3 px-item py-item text-body transition-colors duration-feedback outline-none focus-visible:ring-3 focus-visible:ring-ring/24 focus-visible:ring-inset';

/** A row in an `ItemList`: media, content, actions. */
export const Item = <M>(h: Html.H<M>) => h.div.attrs({ 'data-slot': 'item' }).class(itemClass);

/** A link row: fills with `row-hover` under the pointer, and ends in an `ItemChevron`. */
export const ItemLink = <M>(h: Html.H<M>, options: { readonly href: string }) =>
  h.a.attrs({ href: options.href, 'data-slot': 'item' }).class(itemClass, 'no-underline hover:bg-row-hover');

/** `default` sits on the title's line; `icon` is a quiet square tile. */
export const ItemMedia = <M>(h: Html.H<M>, options: { readonly variant?: 'default' | 'icon' | undefined } = {}) =>
  h.div
    .attrs({ 'data-slot': 'item-media', 'data-variant': options.variant ?? 'default' })
    .class(
      'flex shrink-0 items-center justify-center gap-related [&_svg]:pointer-events-none',
      options.variant === 'icon'
        ? "size-control-sm rounded-control-lg bg-muted text-muted-foreground group-has-data-[slot=item-description]/item:size-control-lg [&_svg:not([class*='size-'])]:size-icon"
        : 'group-has-data-[slot=item-description]/item:min-h-lh group-has-data-[slot=item-description]/item:self-start group-has-data-[slot=item-description]/item:py-0.5',
    );

export const ItemContent = <M>(h: Html.H<M>) =>
  h.div.attrs({ 'data-slot': 'item-content' }).class('flex min-w-0 flex-[1_1_6rem] flex-col gap-tight');

export const ItemTitle = <M>(h: Html.H<M>) =>
  h.div.attrs({ 'data-slot': 'item-title' }).class('block w-fit max-w-full min-w-0 truncate text-body font-medium');

export const ItemDescription = <M>(h: Html.H<M>) =>
  h.p
    .attrs({ 'data-slot': 'item-description' })
    .class('line-clamp-2 text-left text-body font-normal wrap-break-word text-muted-foreground');

export const ItemActions = <M>(h: Html.H<M>) =>
  h.div.attrs({ 'data-slot': 'item-actions' }).class('flex items-center gap-related');

/** The trailing arrow of a link row: it nudges right while the row is hovered or focused. */
export const ItemChevron = <M>(h: Html.H<M>) =>
  Icon(h, IconChevronRight).class(
    'size-icon shrink-0 text-faint-foreground transition-[color,translate] duration-feedback group-hover/item:text-muted-foreground group-focus-visible/item:text-muted-foreground motion-safe:group-hover/item:translate-x-0.5 motion-safe:group-focus-visible/item:translate-x-0.5',
  );
