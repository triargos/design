import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { IconChevronRight } from '@tabler/icons-react';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { InputSeatContext } from '~/components/ui/input';
import { Skeleton } from '~/components/ui/skeleton';

import { useReducedMotion } from '~/hooks/use-reduced-motion';
import { LoadMore, useVirtualRows } from '~/hooks/use-virtual-rows';
import { springEasing } from '~/lib/animate';
import { cn } from '~/lib/utils';

type ItemPlacement = 'standalone' | 'list';

const ItemPlacementContext = React.createContext<ItemPlacement>('standalone');

/**
 * Columns every row of a list shares with its `ItemListHeader`, as a table's cells share its columns: the media, the
 * content's columns, the actions. The list is a grid and each row a subgrid of it, so a column is as wide in every row,
 * and the header names a column without holding the media or actions that size the others.
 */
type ItemListColumns = {
  /** The rows carry an `ItemMedia`: a column at the start, as wide as it. */
  readonly media?: boolean;
  /** The columns of the content, start to end. */
  readonly content: ReadonlyArray<ItemListContentColumn>;
  /** The rows carry an `ItemActions`: a column at the end, as wide as it. */
  readonly actions?: boolean;
};

type ItemListContentColumn = {
  /** Its track size (`minmax(12rem, 1fr)`). */
  readonly track: string;
  /** It holds fields: its name in the `ItemListHeader` starts on their text. */
  readonly fields?: boolean;
};

const ItemColumnsContext = React.createContext<ItemListColumns | null>(null);

/** The column an `ItemListColumn` names, given by the `ItemListHeader` from its place. */
const ItemListContentColumnContext = React.createContext<ItemListContentColumn | undefined>(undefined);

/** The list's `ItemListHeader` element, for a list that measures its rows against it (`SortableItemList`). */
const ItemListHeaderRefContext = React.createContext<React.Ref<HTMLDivElement> | undefined>(undefined);

/**
 * The grid of a list with `columns`. In a narrow list (below `@md` of its own width) the content's columns stack in one,
 * the media and actions beside the first line, in every row and the header at once.
 */
const itemListColumnsStyle = ({ media = false, content, actions = false }: ItemListColumns) =>
  ({
    '--item-list-columns': [media && 'auto', ...content.map((column) => column.track), actions && 'auto']
      .filter(Boolean)
      .join(' '),
    '--item-list-columns-stacked': [media && 'auto', 'minmax(0,1fr)', actions && 'auto'].filter(Boolean).join(' '),
    '--item-list-content-start': media ? 2 : 1,
  }) as React.CSSProperties;

// Its column gap is `Item`'s gap, which each row (a subgrid) takes over.
const itemListRowsVariants = cva('', {
  variants: {
    columns: {
      false: '',
      true: 'grid grid-cols-(--item-list-columns) gap-x-3 @max-md:grid-cols-(--item-list-columns-stacked)',
    },
  },
});

/**
 * A row of an `ItemList`: a list item around one `Item`, which pads itself `item` on every side. The hairline sits
 * between rows, inset `item`, on the text edge. In a card the row runs to the card's edge, which clips a hover or
 * selected fill to its corners.
 */
function ItemListRow({ last, className, ...props }: React.ComponentProps<'div'> & { last: boolean }) {
  const columns = React.use(ItemColumnsContext);
  return (
    <ItemPlacementContext value='list'>
      <div
        role='listitem'
        data-slot='item-list-row'
        className={cn(
          'relative after:absolute after:inset-x-item after:bottom-0 after:h-px after:bg-border-subtle after:transition-opacity after:duration-fold motion-reduce:after:transition-none',
          last && 'after:opacity-0',
          columns !== null && 'col-span-full grid grid-cols-subgrid',
          className,
        )}
        {...props}
      />
    </ItemPlacementContext>
  );
}

/** The list's own element; `aria-label` and `aria-labelledby` name the list inside it. */
type ItemListElementProps = Omit<React.ComponentProps<'div'>, 'children' | 'role'>;

type ItemListColumnsProps =
  | {
      /** Columns every row shares, as a table's; with them a `header` names the columns. */
      readonly columns: ItemListColumns;
      /** An `ItemListHeader` above the rows. */
      readonly header?: React.ReactNode;
    }
  | { readonly columns?: undefined; readonly header?: undefined };

type ItemListProps<T> = ItemListElementProps &
  (
    | ({
        readonly virtualized?: false;
        /** The `Item`s. */
        readonly children?: React.ReactNode;
      } & ItemListColumnsProps)
    | {
        /**
         * Only the rows in view render, measured as they mount. The list scrolls itself: give it a height (`h-80`, or
         * `min-h-0 flex-1` in a full-height column).
         */
        readonly virtualized: true;
        readonly items: ReadonlyArray<T>;
        readonly itemKey: (item: T) => string;
        /** A row: one `Item`. */
        readonly children: (item: T, index: number) => React.ReactNode;
        /** A row's height before it is measured. */
        readonly estimatedItemSize?: number;
        /** More items exist: near the end of the list, `onLoadMore` asks for them. */
        readonly hasMore?: boolean;
        /** Shows a spinner after the last row. */
        readonly isLoadingMore?: boolean;
        readonly onLoadMore?: () => void;
        /** Announced while more rows load. */
        readonly loadingLabel?: string;
        /**
         * The element that scrolls the rows, when it holds more than the list (the page's scroll panel, a dialog
         * body). `null` until it mounts. Unset, the list scrolls itself.
         */
        readonly scrollElement?: HTMLElement | null;
      }
  );

/**
 * Rows that run to the card's edge, hairlines between them: put it straight in a `CardContent`, no class. It springs its height when rows come and go or change size (reduced
 * motion: it jumps); a row that animates its own height, as an `Accordion` panel does, sets the pace instead. It clips its
 * rows only while it springs (`overflow-clip`: focus cannot scroll it). `virtualized` for a long list. While the rows load, `ItemListSkeleton` stands in for it.
 */
function ItemList<T>(props: ItemListProps<T>) {
  if (props.virtualized) return <VirtualizedItemList {...props} />;
  const { virtualized: _, ...rest } = props;
  return <StaticItemList {...rest} />;
}

function StaticItemList({
  children,
  ...props
}: ItemListElementProps & ItemListColumnsProps & { children?: React.ReactNode }) {
  const rows = React.Children.toArray(children);
  return (
    <ItemListFrame {...props}>
      {rows.map((row, index) => (
        <ItemListRow key={React.isValidElement(row) ? row.key : index} last={index === rows.length - 1}>
          {row}
        </ItemListRow>
      ))}
    </ItemListFrame>
  );
}

/**
 * An `ItemList` that takes its `ItemListRow`s as they are, for a list that renders its own rows (`SortableItemList`).
 * It springs and clips as `ItemList` does. `headerRef` gets the `ItemListHeader`'s element.
 */
function ItemListFrame({
  className,
  children,
  columns,
  header,
  headerRef,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...props
}: ItemListElementProps &
  ItemListColumnsProps & { children?: React.ReactNode; headerRef?: React.Ref<HTMLDivElement> }) {
  const rowsRef = useListFold();
  return (
    <div
      data-slot='item-list'
      data-edge=''
      className={cn('data-folding:overflow-clip', columns && '@container', className)}
      {...props}>
      <ItemColumnsContext value={columns ?? null}>
        <div
          ref={rowsRef}
          role='list'
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          className={itemListRowsVariants({ columns: columns !== undefined })}
          style={columns && itemListColumnsStyle(columns)}>
          <ItemListHeaderRefContext value={headerRef}>{columns && header}</ItemListHeaderRefContext>
          {children}
        </div>
      </ItemColumnsContext>
    </div>
  );
}

/**
 * The names of a list's `columns`, above its rows: `ItemListColumn`s, one per column of the content. It holds no media
 * or actions: the list's columns size them from the rows. Hidden from assistive tech, as each field in the rows carries
 * its own name (`aria-label`); a narrow list stacks the names as its rows stack their fields.
 */
function ItemListHeader({ className, children, ...props }: React.ComponentProps<'div'>) {
  const columns = React.use(ItemColumnsContext);
  return (
    <div
      ref={React.use(ItemListHeaderRefContext)}
      data-slot='item-list-header'
      aria-hidden
      className={cn(
        'col-span-full grid grid-cols-subgrid',
        // A line across the list, as under a table's header: the rows' hairlines are lighter and inset.
        'relative gap-y-section px-item pt-item pb-related after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border',
        '*:first:col-start-(--item-list-content-start) @max-md:*:col-start-(--item-list-content-start)',
        className,
      )}
      {...props}>
      {React.Children.map(children, (child, index) => (
        <ItemListContentColumnContext value={columns?.content[index]}>{child}</ItemListContentColumnContext>
      ))}
    </div>
  );
}

/** A column's name in an `ItemListHeader`, in the order of the list's `content` columns. */
function ItemListColumn({ className, ...props }: React.ComponentProps<'span'>) {
  const column = React.use(ItemListContentColumnContext);
  return (
    <span
      data-slot='item-list-column'
      className={cn('min-w-0 truncate text-caption text-muted-foreground', column?.fields && 'ps-item', className)}
      {...props}
    />
  );
}

/** Height changes a running animation in the rows makes: they move the rows themselves, frame by frame. */
const foldsItself = (animation: Animation) =>
  animation instanceof CSSTransition
    ? animation.transitionProperty === 'height' || animation.transitionProperty === 'grid-template-rows'
    : animation.effect instanceof KeyframeEffect &&
      animation.effect.getKeyframes().some((keyframe) => 'height' in keyframe || 'gridTemplateRows' in keyframe);

/**
 * Springs the list from the height it shows to its rows' new height whenever they resize, and leaves it `auto`
 * otherwise, so it never clips a row. A resize from a row's own height animation passes through: a spring behind it
 * would trail the row and overshoot after it settled.
 */
function useListFold() {
  const rowsRef = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  React.useLayoutEffect(() => {
    const rows = rowsRef.current;
    const list = rows?.parentElement;
    if (!rows || !list) return;
    let height = rows.getBoundingClientRect().height;
    let fold: Animation | undefined;
    const observer = new ResizeObserver(() => {
      const next = rows.getBoundingClientRect().height;
      if (next === height) return;
      // Mid-spring the list stands between two heights: the next spring starts there.
      const from = fold?.playState === 'running' ? list.getBoundingClientRect().height : height;
      height = next;
      fold?.cancel();
      if (reduced || rows.getAnimations({ subtree: true }).some(foldsItself)) return;
      const duration = parseFloat(getComputedStyle(list).getPropertyValue('--transition-duration-fold')) || 400;
      // No fill: the finished spring hands the height back to `auto`.
      list.dataset.folding = '';
      const runningFold = list.animate({ height: [`${from}px`, `${next}px`] }, { duration, easing: springEasing() });
      fold = runningFold;
      const endFold = () => {
        if (fold === runningFold) delete list.dataset.folding;
      };
      runningFold.addEventListener('finish', endFold);
      runningFold.addEventListener('cancel', endFold);
    });
    observer.observe(rows);
    return () => {
      observer.disconnect();
      fold?.cancel();
    };
  }, [reduced]);
  return rowsRef;
}

function VirtualizedItemList<T>({
  className,
  items,
  itemKey,
  children,
  estimatedItemSize = 72,
  hasMore = false,
  isLoadingMore = false,
  onLoadMore,
  loadingLabel,
  scrollElement,
  virtualized: _,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...props
}: Extract<ItemListProps<T>, { virtualized: true }>) {
  const ownScroll = scrollElement === undefined;
  const [container, setContainer] = React.useState<HTMLDivElement | null>(null);
  const scroller = ownScroll ? container : scrollElement;
  const [list, setList] = React.useState<HTMLDivElement | null>(null);
  const { virtualizer, scrollMargin, sentinelRef } = useVirtualRows({
    items,
    itemKey,
    estimatedItemSize,
    scroller,
    start: list,
    hasMore,
    isLoadingMore,
    onLoadMore,
  });
  const rows = virtualizer.getVirtualItems();

  return (
    <div
      ref={setContainer}
      data-slot='item-list'
      data-edge=''
      // Its own scroll box is a tab stop, so the keyboard can scroll a list whose rows hold nothing focusable.
      tabIndex={ownScroll ? 0 : undefined}
      className={cn(
        ownScroll &&
          'overflow-y-auto overscroll-contain outline-none focus-visible:ring-3 focus-visible:ring-ring/24 focus-visible:ring-inset',
        className,
      )}
      {...props}>
      <div
        ref={setList}
        role='list'
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        className='relative w-full'
        style={{ height: virtualizer.getTotalSize() }}>
        {/* The rows in view flow in one block, moved down to the first one. */}
        <div
          className='absolute top-0 left-0 w-full'
          style={{ transform: `translateY(${(rows[0]?.start ?? 0) - scrollMargin}px)` }}>
          {rows.map((row) => (
            <ItemListRow
              key={row.key}
              ref={virtualizer.measureElement}
              data-index={row.index}
              aria-setsize={items.length}
              aria-posinset={row.index + 1}
              last={row.index === items.length - 1}>
              {children(items[row.index]!, row.index)}
            </ItemListRow>
          ))}
        </div>
      </div>
      <LoadMore sentinelRef={sentinelRef} hasMore={hasMore} isLoadingMore={isLoadingMore} label={loadingLabel} />
    </div>
  );
}

const SKELETON_TITLE_WIDTHS = ['w-40', 'w-32', 'w-48'];
const SKELETON_DESCRIPTION_WIDTHS = ['w-64', 'w-56', 'w-72'];

type ItemListSkeletonProps = Omit<React.ComponentProps<'div'>, 'children'> & {
  /** How many rows. */
  readonly rows?: number;
  /** The media the real rows carry: an `ItemMedia variant='icon'` tile, or a 40px `Avatar`. None by default. */
  readonly media?: 'icon' | 'avatar';
  /** A description line under each title (default), or the title alone. */
  readonly description?: boolean;
};

/**
 * The rows of an `ItemList` while they load, in its place. It is the real `Item` structure (row padding, media, title
 * and description at their line height), so the card keeps its height when the data arrives. Hidden from assistive
 * tech; title widths vary per row.
 */
function ItemListSkeleton({ rows = 3, media, description = true, className, ...props }: ItemListSkeletonProps) {
  return (
    <div data-slot='item-list' data-edge='' aria-hidden className={className} {...props}>
      {Array.from({ length: rows }, (_, index) => (
        <ItemListRow key={index} role={undefined} last={index === rows - 1}>
          <Item>
            {media === 'icon' && (
              <ItemMedia variant='icon' className='bg-transparent'>
                <Skeleton className='size-full rounded-[inherit]' />
              </ItemMedia>
            )}
            {media === 'avatar' && (
              <ItemMedia>
                <Skeleton className='size-10 rounded-full' />
              </ItemMedia>
            )}
            <ItemContent>
              <ItemTitle className='h-lh'>
                <Skeleton
                  className={cn('h-3.5 max-w-full', SKELETON_TITLE_WIDTHS[index % SKELETON_TITLE_WIDTHS.length])}
                />
              </ItemTitle>
              {description && (
                // Not an `ItemDescription`: a `p` cannot hold the skeleton's `div`. The slot keeps the media aligned.
                <div data-slot='item-description' className='flex h-lh items-center'>
                  <Skeleton
                    className={cn(
                      'h-3 max-w-full',
                      SKELETON_DESCRIPTION_WIDTHS[index % SKELETON_DESCRIPTION_WIDTHS.length],
                    )}
                  />
                </div>
              )}
            </ItemContent>
          </Item>
        </ItemListRow>
      ))}
    </div>
  );
}

/**
 * A row: media, content, actions. In an `ItemList` it loses its own corners and edge. A link row fills with `row-hover`
 * under the pointer and ends in an `ItemChevron`; a `selected` row fills with `muted`.
 *
 * Media and actions keep their size. The content shrinks to 6rem (the title truncates, the description clamps at two
 * lines); below that the actions wrap to a line of their own, at the row's start.
 *
 * With an `ItemMeta` in its actions the content keeps its natural width and the actions take the rest of the line.
 */
const itemVariants = cva(
  'group/item flex w-full flex-wrap items-center gap-3 px-item py-item text-body transition-colors duration-feedback outline-none focus-visible:ring-3 focus-visible:ring-ring/24 data-selected:bg-muted [a]:no-underline [a]:hover:bg-row-hover',
  {
    variants: {
      placement: {
        standalone: 'rounded-block border border-transparent focus-visible:border-ring',
        list: 'focus-visible:ring-inset',
      },
      // In a list with `columns` the media and actions take the first line of their columns, and each child of the
      // content a column of its own (stacked, the content's column, one line each).
      columns: {
        false: '',
        true: [
          'col-span-full grid grid-cols-subgrid',
          // Stacked fields overhang their line by (control − line)/2 each: `section` keeps two of them apart.
          'gap-y-section',
          '*:data-[slot=item-media]:col-start-1 *:data-[slot=item-media]:row-start-1',
          '*:data-[slot=item-actions]:col-end-[-1] *:data-[slot=item-actions]:row-start-1',
          '*:data-[slot=item-content]:contents @max-md:*:data-[slot=item-content]:*:col-start-(--item-list-content-start)',
        ],
      },
    },
  },
);

function Item({
  className,
  render,
  selected = false,
  ...props
}: useRender.ComponentProps<'div'> & { selected?: boolean }) {
  const placement = React.use(ItemPlacementContext);
  const columns = React.use(ItemColumnsContext);
  const item = useRender({
    defaultTagName: 'div',
    render,
    state: { slot: 'item', selected },
    props: mergeProps<'div'>(
      {
        className: cn(itemVariants({ placement, columns: columns !== null }), className),
      },
      props,
    ),
  });
  // A list inside the row (a menu, a popover) lays out its own items.
  return <ItemColumnsContext value={null}>{item}</ItemColumnsContext>;
}

// Beside a title and description: `default` media up to 17px (an icon, a checkbox, a dot) stays on the title's line,
// taller media start 2px down; `icon` is a quiet square tile, centred, `control-sm` beside a title alone and
// `control-lg` beside both (a little shorter than the two lines).
const itemMediaVariants = cva('flex shrink-0 items-center justify-center gap-related [&_svg]:pointer-events-none', {
  variants: {
    variant: {
      default:
        'group-has-data-[slot=item-description]/item:min-h-lh group-has-data-[slot=item-description]/item:self-start group-has-data-[slot=item-description]/item:py-0.5',
      icon: "size-control-sm rounded-control-lg bg-muted text-muted-foreground group-has-data-[slot=item-description]/item:size-control-lg [&_svg:not([class*='size-'])]:size-icon",
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

function ItemMedia({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof itemMediaVariants>) {
  return (
    <div
      data-slot='item-media'
      data-variant={variant}
      className={cn(itemMediaVariants({ variant }), className)}
      {...props}
    />
  );
}

function ItemContent({ className, children, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='item-content'
      className={cn(
        // Not `basis-auto`: a long title or a description would start as one unwrapped line and push the content below the media.
        'flex min-w-0 flex-[1_1_6rem] flex-col gap-tight group-has-[[data-slot=item-meta]]/item:flex-initial [&+[data-slot=item-content]]:flex-none',
        className,
      )}
      {...props}>
      <InputSeatContext value='row'>{children}</InputSeatContext>
    </div>
  );
}

/**
 * One line. Plain text truncates with an ellipsis. With an element beside the text (a badge, an icon, a dot) the title
 * is a flex row: wrap the text in a plain `span`, which truncates while the others keep their size (a bare text node
 * cannot shrink in a flex row).
 */
function ItemTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='item-title'
      className={cn(
        'block w-fit max-w-full min-w-0 truncate text-body font-medium underline-offset-4',
        'has-[>*]:flex has-[>*]:items-center has-[>*]:gap-related has-[>*]:*:shrink-0 has-[>*]:[&>span:not([data-slot])]:shrink has-[>*]:[&>span:not([data-slot])]:truncate',
        className,
      )}
      {...props}
    />
  );
}

function ItemDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot='item-description'
      className={cn(
        'line-clamp-2 text-left text-body wrap-break-word font-normal text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
        className,
      )}
      {...props}
    />
  );
}

function ItemActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='item-actions'
      className={cn('flex items-center gap-related has-data-[slot=item-meta]:flex-1', className)}
      {...props}
    />
  );
}

/**
 * Muted text at the start of an `ItemActions` (a count, a date, a short note): it takes the line's free space, ends at
 * the actions after it and truncates, so the actions stay at the row's end and the title keeps its width.
 */
function ItemMeta({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot='item-meta'
      className={cn('w-0 min-w-0 flex-1 truncate text-end text-body text-muted-foreground', className)}
      {...props}
    />
  );
}

/** The trailing arrow of a link row: it nudges right while the row is hovered or focused (reduced motion: it stays). */
function ItemChevron({ className, ...props }: React.ComponentProps<typeof IconChevronRight>) {
  return (
    <IconChevronRight
      data-slot='item-chevron'
      aria-hidden
      className={cn(
        'size-icon shrink-0 text-faint-foreground transition-[color,translate] duration-feedback',
        'group-hover/item:text-muted-foreground group-focus-visible/item:text-muted-foreground',
        'motion-safe:group-hover/item:translate-x-0.5 motion-safe:group-focus-visible/item:translate-x-0.5',
        className,
      )}
      {...props}
    />
  );
}

const itemLineClassName = 'flex basis-full items-center justify-between gap-related';

/** A full-width line above the row's media and content (the row wraps). */
function ItemHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='item-header' className={cn(itemLineClassName, className)} {...props} />;
}

/** A full-width line below the row's media and content. */
function ItemFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='item-footer' className={cn(itemLineClassName, className)} {...props} />;
}

export type { ItemListColumns, ItemListColumnsProps, ItemListContentColumn };

export {
  Item,
  ItemList,
  ItemListColumn,
  ItemListFrame,
  ItemListHeader,
  ItemListRow,
  ItemListSkeleton,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemMeta,
  ItemChevron,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
};
