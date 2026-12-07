import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { IconChevronRight } from '@tabler/icons-react';
import { type ComponentProps, type ReactNode, createContext, use, useId, useState } from 'react';

import { Button } from '~/components/ui/button';
import type { Emphasis, Intent } from '~/components/ui/intent-variants';
import { usePresence } from '~/hooks/use-presence';
import { cn } from '~/lib/utils';

// Two variants, one markup: `Card` > `CardHeader` > `CardContent` > `CardFooter`.
//
// `shell` (the default): a tinted shell (`--card-shell`, default `--shell`) around the content, the header and footer
// bands on the tint. The card is a grid (header, panel, footer rows) and its `::before`, a grid item over the rows,
// draws the tint: no wrapper, so the parts stay siblings. The content is a card of its own `card-inset` inside it:
// its `--edge` all round, `shadow-card`, `rounded-inner`, so it stays concentric at any card radius or inset. Bands
// pad `card` + 1px inside the inset, the content's text edge. Tables (`Table variant='card'`) and blocks that need
// their label inside take it. Without a header (and not around a table) a shell draws no tint: the content stands
// alone, as a plain surface.
//
// A table brings its own band, the column row, so a shell around one sets its header above the shell, as `plain`
// does: one band on top, and the title stays a heading. The tint then starts at row 2.
//
// `plain`, the exception: the header sits above the card, on the page, as a section title; the surface holds the
// content and the footer. The same grid, its `::before` the surface over the content and footer rows. Content and
// footer sit on one text edge, `card` in from the 1px edge; the header pads the same, so its title starts on that edge.
// The title floats `group` above an untinted surface, so the block reads looser than a shell: keep it for a block whose
// title is a page section heading.
//
// Without a `Card` around it, `CardContent` draws its own surface at `rounded-card` (a list under a plain section
// title).

type CardVariant = 'shell' | 'plain';
type CardIntent = Extract<Intent, 'neutral' | 'destructive' | 'warning'>;
type CardEmphasis = Extract<Emphasis, 'ghost' | 'subtle'>;

const subtleShell: Record<CardIntent, string> = {
  neutral: '[--card-shell:var(--shell)]',
  destructive: '[--card-shell:var(--destructive-subtle)]',
  warning: '[--card-shell:var(--warning-subtle)]',
};

/** The variant of the card around a part; `null` outside a card. */
const CardVariantContext = createContext<CardVariant | null>(null);

/** A `collapsible` card's state, for its parts; `null` in any other card. */
type CardCollapse = {
  readonly open: boolean;
  readonly toggle: () => void;
  readonly contentId: string;
  readonly titleId: string;
  readonly toggleLabel: string | undefined;
};

const CardCollapseContext = createContext<CardCollapse | null>(null);

type CardCollapseProps =
  | {
      readonly collapsible?: false;
      readonly open?: never;
      readonly defaultOpen?: never;
      readonly onOpenChange?: never;
      readonly toggleLabel?: never;
    }
  | {
      /** A toggle before the title folds the content and footer away; closed, they unmount. A `shell` only. */
      readonly collapsible: true;
      readonly open?: boolean;
      readonly defaultOpen?: boolean;
      readonly onOpenChange?: (open: boolean) => void;
      /** The toggle's name when the header holds no `CardTitle` (a name field); otherwise the title names it. */
      readonly toggleLabel?: string;
    };

type CardProps = ComponentProps<'section'> & { intent?: CardIntent; emphasis?: CardEmphasis } & (
    | ({ variant: 'plain' } & Extract<CardCollapseProps, { collapsible?: false }>)
    | ({ variant?: 'shell' } & CardCollapseProps)
  );

/**
 * A content block. `shell` (the default): a tinted shell around the content, the header a title band inside it, or
 * above it over a table. Without a header (and not around a table) a shell draws no tint: the content is a plain
 * surface. `plain`: the header is the block's title, above the card; the card holds content and footer.
 * `intent` colors the title; `emphasis='subtle'` also tints the shell in it (`plain` has no shell to tint).
 * Stretched by its parent (a `CardGrid` row), the card gives the extra height to the content row only.
 * `collapsible` (a shell only): a toggle before the title folds the content and footer away; closed, they unmount.
 */
function Card({
  className,
  variant = 'shell',
  intent = 'neutral',
  emphasis = 'ghost',
  collapsible = false,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  toggleLabel,
  ...props
}: CardProps) {
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;
  const contentId = useId();
  const titleId = useId();
  const collapse: CardCollapse | null = collapsible
    ? {
        open,
        toggle: () => {
          setOpenState(!open);
          onOpenChange?.(!open);
        },
        contentId,
        titleId,
        toggleLabel,
      }
    : null;
  return (
    <CardVariantContext value={variant}>
      <CardCollapseContext value={collapse}>
        <section
          data-slot='card'
          data-variant={variant}
          data-intent={intent}
          data-closed={collapse && !collapse.open ? '' : undefined}
          className={cn(
            'group/card rounded-card [--outer-radius:var(--radius-card)]',
            variant === 'plain'
              ? [
                  // Every part in the one column: auto-placement would set a part beside the surface, never on it.
                  'grid grid-cols-1 grid-rows-[auto_1fr_auto] *:col-start-1 [--outer-inset:1px]',
                  // The surface: an `--edge` border inside the box, `bg-clip-padding` keeps the fill off it.
                  "before:col-start-1 before:row-start-2 before:row-end-4 before:rounded-card before:border before:border-(--edge) before:bg-card before:bg-clip-padding before:shadow-card before:content-['']",
                ]
              : [
                  // Header, panel (`CardContent` or a table), footer: rows 1, 2, 3, each part placed, as the tint
                  // fills every cell and would push an auto-placed part below it.
                  'grid grid-cols-1 grid-rows-[auto_1fr_auto] *:col-start-1 *:row-start-2 *:data-[slot=card-header]:row-start-1 *:data-[slot=card-footer]:row-start-3',
                  emphasis === 'subtle' ? subtleShell[intent] : subtleShell.neutral,
                  '[--outer-inset:var(--spacing-card-inset)]',
                  "before:col-start-1 before:row-start-1 before:row-end-4 before:rounded-card before:bg-(--card-shell) before:content-['']",
                  'has-[>[data-slot=table-container]]:before:row-start-2',
                  'not-has-[>[data-slot=card-header]]:not-has-[>[data-slot=table-container]]:before:hidden',
                ],
            className,
          )}
          {...props}
        />
      </CardCollapseContext>
    </CardVariantContext>
  );
}

/**
 * A name field in place of the `CardTitle` (`Input emphasis='ghost'`): it overhangs the title's 24px line as the actions
 * do, so the band keeps its height, and it takes the title's type.
 */
const fieldAsTitle =
  '*:data-[slot=input]:-my-[calc((var(--spacing-control)-1.5rem)/2)] *:data-[slot=input]:text-subheading';

/** A collapsible card's toggle, before the title: `control-sm`, overhanging the title's line as the actions do. */
function CardToggle({ collapse }: { collapse: CardCollapse }) {
  return (
    <Button
      intent='neutral'
      emphasis='ghost'
      size='icon-sm'
      aria-expanded={collapse.open}
      aria-controls={collapse.open ? collapse.contentId : undefined}
      aria-label={collapse.toggleLabel}
      aria-labelledby={collapse.toggleLabel === undefined ? collapse.titleId : undefined}
      onClick={collapse.toggle}
      // Open is not pressed: the chevron's turn shows it. No `aria-expanded` fill and color (a menu trigger's), hover stays.
      className='-my-[calc((var(--spacing-control-sm)-1.5rem)/2)] shrink-0 aria-expanded:not-hover:bg-transparent aria-expanded:not-hover:text-current'>
      <IconChevronRight className='transition-transform duration-move ease-move in-aria-expanded:rotate-90 motion-reduce:transition-none' />
    </Button>
  );
}

/**
 * Title and description, `actions` at the end. `plain`, and outside a card: the block's title on the page, `group` above the card,
 * actions centred on the text and wrapping below it on a narrow screen. `shell`: a title band on the tint, the text
 * `card-inset` + `card-band` from the shell's edge above and from the content below (or the shell's edge, alone), the description `tight` under the title; keep it to one sentence. Both start `card` inside the
 * card's 1px edge, so the title starts on the content's text edge and the actions end where row actions do.
 */
function CardHeader({ className, actions, children, ...props }: ComponentProps<'div'> & { actions?: ReactNode }) {
  const variant = use(CardVariantContext) ?? 'plain';
  if (variant === 'plain') {
    return (
      <div
        data-slot='card-header'
        className={cn(
          'row-start-1 flex flex-wrap items-center justify-between gap-x-group gap-y-related px-[calc(var(--spacing-card)+1px)] pb-group',
          className,
        )}
        {...props}>
        <div className='flex min-w-0 flex-1 basis-64 flex-col gap-tight'>{children}</div>
        {actions !== undefined && <div className='flex shrink-0 items-center gap-related'>{actions}</div>}
      </div>
    );
  }
  const collapse = use(CardCollapseContext);
  if (collapse) {
    return (
      <div
        data-slot='card-header'
        className={cn(
          'mx-card-inset my-card-inset flex flex-wrap items-center justify-between gap-x-group gap-y-related px-[calc(var(--spacing-card)+1px)] py-card-band',
          className,
        )}
        {...props}>
        <div className='flex min-w-0 flex-auto items-center gap-related'>
          <CardToggle collapse={collapse} />
          <div className={cn('flex min-w-0 flex-auto flex-col gap-tight', fieldAsTitle)}>{children}</div>
        </div>
        {actions !== undefined && (
          <div className='-my-[calc((var(--spacing-control-sm)-1.5rem)/2)] flex shrink-0 items-center gap-related'>
            {actions}
          </div>
        )}
      </div>
    );
  }
  // Over a table: above the shell, as `plain` (the `group-has` classes).
  const overTable = [
    'group-has-[>[data-slot=table-container]]/card:m-0 group-has-[>[data-slot=table-container]]/card:px-[calc(var(--spacing-card)+var(--spacing-card-inset)+1px)]',
    'group-has-[>[data-slot=table-container]]/card:pt-0 group-has-[>[data-slot=table-container]]/card:pb-group',
  ];
  if (actions === undefined) {
    return (
      <div
        data-slot='card-header'
        className={cn(
          'mx-card-inset my-card-inset flex flex-col gap-tight px-[calc(var(--spacing-card)+1px)] py-card-band',
          fieldAsTitle,
          overTable,
          className,
        )}
        {...props}>
        {children}
      </div>
    );
  }
  return (
    <div
      data-slot='card-header'
      className={cn(
        'mx-card-inset my-card-inset flex flex-wrap items-center justify-between gap-x-group gap-y-related px-[calc(var(--spacing-card)+1px)] py-card-band',
        overTable,
        className,
      )}
      {...props}>
      {/* Its own width, not a fixed basis: a short title keeps its actions beside it, a long one wraps them below. */}
      <div className={cn('flex min-w-0 flex-auto flex-col gap-tight', fieldAsTitle)}>{children}</div>
      {/* Negative margin: `control-sm` actions overhang the title's 24px line instead of growing the band, so a
          header is as tall with actions as without. Above a table the title is a heading, tall enough for them. */}
      <div className='-my-[calc((var(--spacing-control-sm)-1.5rem)/2)] flex shrink-0 items-center gap-related group-has-[>[data-slot=table-container]]/card:my-0'>
        {actions}
      </div>
    </div>
  );
}

/**
 * Springs open and closed with `show`; its children sit in a row at the end (actions). `plain`: a `muted` band under a rule, as `DialogFooter`, in the card's bottom
 * corners. `shell`: the header band mirrored, on the tint.
 */
function CardFooter({ className, show = true, children, ...props }: ComponentProps<'div'> & { show?: boolean }) {
  const variant = use(CardVariantContext);
  const collapse = use(CardCollapseContext);
  const presence = usePresence<HTMLDivElement>(show && (collapse?.open ?? true));
  if (!presence.mounted) return null;
  return (
    // grid-template-rows (0fr ↔ 1fr), not height: a fold to `auto` without measuring.
    <div
      ref={presence.ref}
      data-slot='card-footer'
      data-surface={variant === 'plain' ? 'card' : undefined}
      data-leaving={presence.leaving || undefined}
      className={cn(
        'grid grid-rows-[1fr] overflow-hidden transition-[grid-template-rows,opacity] duration-fold ease-spring-bounce',
        'data-leaving:opacity-0 data-leaving:duration-fold-sm data-leaving:ease-spring motion-safe:data-leaving:grid-rows-[0fr]',
        'motion-reduce:duration-fold-sm motion-reduce:ease-enter',
        presence.entering && 'starting:opacity-0 motion-safe:starting:grid-rows-[0fr]',
        variant === 'plain' && 'row-start-3 mx-px mb-px rounded-b-inner border-t bg-muted',
        variant === 'shell' && (collapse ? 'mx-card-inset' : 'mx-card-inset mb-card-inset'),
      )}>
      {/* min-h-0: grid items default to min-height:auto and would refuse to collapse to 0fr. */}
      <div className='min-h-0 overflow-hidden'>
        {/* A margin on the child, not padding on the grid item: padding floors the grid track and the fold stalls
          before unmount. */}
        <div
          className={cn(
            'flex items-center justify-end gap-related',
            // A shell's band as the header's, mirrored: a 24px line the buttons overhang, centred, so the band is as
            // tall as the header's whatever their size; `card-inset` + `card-band` from the content above, inside the
            // fold. In a collapsible card the inset below sits in it too: the header takes it once closed, and outside
            // the card would hold it until unmount and then jump.
            variant === 'shell'
              ? [
                  'h-6 mx-[calc(var(--spacing-card)+1px)] mt-[calc(var(--spacing-card-band)+var(--spacing-card-inset))]',
                  collapse ? 'mb-[calc(var(--spacing-card-band)+var(--spacing-card-inset))]' : 'mb-card-band',
                ]
              : 'mx-card my-card-band',
            className,
          )}
          {...props}>
          {children}
        </div>
      </div>
    </div>
  );
}

/** In a `collapsible` card it names the toggle: its `id` is the card's. */
function CardTitle({ className, ...props }: ComponentProps<'h2'>) {
  const variant = use(CardVariantContext) ?? 'plain';
  const collapse = use(CardCollapseContext);
  return (
    <h2
      data-slot='card-title'
      id={collapse?.titleId}
      className={cn(
        // `plain`, and a shell's over a table: a section title, the heading role. `shell`: the subheading, a step
        // below a section title and above the 14px row titles.
        variant === 'plain'
          ? 'text-heading'
          : 'text-subheading group-has-[>[data-slot=table-container]]/card:text-heading',
        'text-balance group-data-[intent=destructive]/card:text-destructive group-data-[intent=warning]/card:text-warning',
        className,
      )}
      {...props}
    />
  );
}

// overflow-hidden clips the selection highlight to the paragraph; without it the gap between wrapped lines is painted
// to the page edge when a drag starts outside the text.
function CardDescription({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p
      data-slot='card-description'
      className={cn('max-w-prose overflow-hidden text-body text-pretty text-muted-foreground', className)}
      {...props}
    />
  );
}

/**
 * The card's content: padded `card`, and it clips what it holds to its corners. A part that runs to the edge or pads
 * itself marks its root `data-edge` (`ItemList`, a `flush` `Accordion`, `Command`, `Empty`) and sits in it unpadded. In a `plain` card it is
 * a region of the surface, 1px in from the surface's edge. In a `shell` card it is that surface `card-inset` inside the
 * tint, `rounded-inner` (see the top of this file). Alone, or in a shell without a header, it is a surface of its own at
 * `rounded-card`. Either way an `--edge` border inside the box (`bg-clip-padding` keeps the fill off it), `shadow-card`.
 * `overflow-clip`, not `overflow-hidden`: a hidden box still scrolls when focus moves into a clipped part, and a clip
 * is no scroll container, so `sticky` inside keeps working.
 */
function CardContent({ className, render, ...props }: useRender.ComponentProps<'div'>) {
  const variant = use(CardVariantContext);
  const collapse = use(CardCollapseContext);
  const presence = usePresence<HTMLDivElement>(collapse?.open ?? true);
  const content = useRender({
    defaultTagName: 'div',
    render,
    state: { slot: 'card-content', surface: 'card' },
    props: mergeProps<'div'>(
      {
        className: cn(
          'overflow-clip p-card',
          'has-[>[data-edge]]:p-0',
          variant === 'plain'
            ? [
                'row-start-2 mx-px mt-px rounded-t-inner',
                '[&:not(:has(+[data-slot=card-footer]))]:mb-px [&:not(:has(+[data-slot=card-footer]))]:rounded-b-inner',
              ]
            : variant === 'shell'
              ? [
                  'mx-card-inset mt-card-inset mb-card-inset rounded-inner border border-(--edge) bg-card bg-clip-padding shadow-card',
                  '[[data-slot=card-header]+&]:mt-0 [&:has(+[data-slot=card-footer])]:mb-0',
                  '[[data-slot=card]:not(:has(>[data-slot=card-header]))>&]:m-0 [[data-slot=card]:not(:has(>[data-slot=card-header]))>&]:rounded-card',
                ]
              : 'rounded-card border border-(--edge) bg-card bg-clip-padding shadow-card',
          collapse && ['mt-0', 'group-has-[>[data-slot=card-footer]]/card:mb-0'],
          className,
        ),
        id: collapse?.contentId,
      },
      props,
    ),
  });
  if (!collapse) return content;
  if (!presence.mounted) return null;
  // The fold of `CardFooter`: grid-template-rows (0fr ↔ 1fr); the surface's margins sit inside it, so they fold too.
  return (
    <div
      ref={presence.ref}
      data-slot='card-content-fold'
      data-leaving={presence.leaving || undefined}
      className={cn(
        'grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-fold ease-spring-bounce',
        'data-leaving:opacity-0 data-leaving:duration-fold-sm data-leaving:ease-spring motion-safe:data-leaving:grid-rows-[0fr]',
        'motion-reduce:duration-fold-sm motion-reduce:ease-enter',
        presence.entering && 'starting:opacity-0 motion-safe:starting:grid-rows-[0fr]',
      )}>
      {/* min-h-0: a grid item defaults to min-height:auto and would refuse to fold to 0fr. */}
      <div className='flex min-h-0 flex-col overflow-hidden'>{content}</div>
    </div>
  );
}

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
