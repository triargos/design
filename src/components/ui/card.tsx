import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { IconChevronRight, IconPencil } from '@tabler/icons-react';
import { cva } from 'class-variance-authority';
import {
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
  createContext,
  use,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { Button } from '~/components/ui/button';
import type { Emphasis, Intent } from '~/components/ui/intent-variants';
import { usePresence } from '~/hooks/use-presence';
import { cn } from '~/lib/utils';

// `Card` is the shell: a `--card-shell` tint (default `--shell`), padded `card-inset`, around `CardHeader`, one panel
// and `CardFooter`. The panel is a `CardContent` (a card of its own: `--edge`, `shadow-card`, `rounded-inner`) or a
// `Table variant='card'`. Header and footer are bands on the tint, a `control-sm` line padded `card-band`, their text on
// the panel's text edge (`card-text` from the panel's edge).
//
// Outside a `Card`, `CardContent` is a surface of its own at `rounded-card`, and `CardHeader` is a section title above
// a card, on the shell's text edge.

type CardIntent = Extract<Intent, 'neutral' | 'destructive' | 'warning'>;
type CardEmphasis = Extract<Emphasis, 'ghost' | 'subtle'>;

const subtleShell: Record<CardIntent, string> = {
  neutral: '[--card-shell:var(--shell)]',
  destructive: '[--card-shell:var(--destructive-subtle)]',
  warning: '[--card-shell:var(--warning-subtle)]',
};

const CardContext = createContext(false);

type CardCollapse = {
  readonly open: boolean;
  readonly toggle: () => void;
  readonly contentId: string;
  readonly titleId: string;
  readonly toggleLabel: string | undefined;
};

const CardCollapseContext = createContext<CardCollapse | null>(null);

type CardProps = ComponentProps<'section'> & { intent?: CardIntent; emphasis?: CardEmphasis };

/**
 * A content block: a tinted shell around a header band, one panel (`CardContent` or `Table variant='card'`) and a
 * footer band. `intent` colors the title; `emphasis='subtle'` also tints the shell in it. Stretched by its parent (a
 * `CardGrid` row), the card gives the extra height to `CardContent`.
 */
function Card({ className, intent = 'neutral', emphasis = 'ghost', ...props }: CardProps) {
  return (
    <CardContext value>
      <section
        data-slot='card'
        data-intent={intent}
        className={cn(
          'group/card flex flex-col rounded-card bg-(--card-shell) p-card-inset [--outer-inset:var(--spacing-card-inset)] [--outer-radius:var(--radius-card)]',
          emphasis === 'subtle' ? subtleShell[intent] : subtleShell.neutral,
          className,
        )}
        {...props}
      />
    </CardContext>
  );
}

/**
 * A `Card` with a toggle before the title that folds the content and footer away; closed, they unmount.
 * `toggleLabel` names the toggle when the header holds neither a `CardTitle` nor a `CardTitleField`; otherwise the
 * title names it.
 */
function CollapsibleCard({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  toggleLabel,
  className,
  ...props
}: CardProps & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  toggleLabel?: string;
}) {
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;
  const contentId = useId();
  const titleId = useId();
  const collapse: CardCollapse = {
    open,
    toggle: () => {
      setOpenState(!open);
      onOpenChange?.(!open);
    },
    contentId,
    titleId,
    toggleLabel,
  };
  return (
    <CardCollapseContext value={collapse}>
      <Card className={cn('pb-0', className)} {...props} />
    </CardCollapseContext>
  );
}

function CardToggle({ collapse }: { collapse: CardCollapse }) {
  return (
    <button
      type='button'
      aria-expanded={collapse.open}
      aria-controls={collapse.open ? collapse.contentId : undefined}
      aria-label={collapse.toggleLabel}
      aria-labelledby={collapse.toggleLabel === undefined ? collapse.titleId : undefined}
      onClick={collapse.toggle}
      className={cn(
        // The chevron alone, no fill, seated as a sortable row's grip (a `size-icon` box, its side bearing pulled out),
        // so it stands over the grips below and the title, `item` after it, over the rows' fields.
        'hit-area relative -ml-[calc(var(--spacing-icon)/4)] flex size-icon shrink-0 items-center justify-center rounded-control-sm text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/24',
        // A pointer clicks it over a `control-sm` square; touch over `hit-area`'s.
        "before:absolute before:inset-[calc((var(--spacing-icon)-var(--spacing-control-sm))/2)] before:content-['']",
      )}>
      <IconChevronRight
        aria-hidden
        className='size-icon-sm transition-transform duration-move ease-move in-aria-expanded:rotate-90 motion-reduce:transition-none'
      />
    </button>
  );
}

// After a toggle the gap is `Item`'s between media and content: the toggle stands over a list's grips, the title over
// its fields.
const cardHeaderTitleVariants = cva('flex min-w-0 flex-auto items-center', {
  variants: {
    toggle: {
      false: 'gap-related',
      true: 'gap-3',
    },
  },
});

/**
 * Title and description, `actions` at the end, wrapping below the text on a narrow screen. In a `Card`: a band on the
 * tint, its text centred on a `control-sm` line, so `control-sm` actions fit without growing it; keep the description
 * to one sentence. Outside a `Card`: the title of the card below it, `section` above it.
 */
function CardHeader({ className, actions, children, ...props }: ComponentProps<'div'> & { actions?: ReactNode }) {
  const inCard = use(CardContext);
  const collapse = use(CardCollapseContext);
  return (
    <div
      data-slot='card-header'
      className={cn(
        'flex flex-wrap items-center justify-between gap-x-section',
        inCard
          ? 'mb-card-inset px-card-text py-card-band'
          : 'gap-y-related px-[calc(var(--spacing-card-text)+var(--spacing-card-inset))] pb-section',
        className,
      )}
      {...props}>
      <div className={cardHeaderTitleVariants({ toggle: collapse !== null })}>
        {collapse !== null && <CardToggle collapse={collapse} />}
        <div
          className={cn(
            'flex min-w-0 flex-auto flex-col gap-tight',
            inCard && 'py-[calc((var(--spacing-control-sm)-1.5rem)/2)]',
          )}>
          {children}
        </div>
      </div>
      {actions !== undefined && <div className='flex shrink-0 items-center gap-related'>{actions}</div>}
    </div>
  );
}

/** Springs open and closed with `show`; its children sit in a row at the end (actions). A band as the header's. */
function CardFooter({ className, show = true, children, ...props }: ComponentProps<'div'> & { show?: boolean }) {
  const collapse = use(CardCollapseContext);
  const presence = usePresence<HTMLDivElement>(show && (collapse?.open ?? true));
  if (!presence.mounted) return null;
  return (
    // grid-template-rows (0fr ↔ 1fr), not height: a fold to `auto` without measuring.
    <div
      ref={presence.ref}
      data-slot='card-footer'
      data-leaving={presence.leaving || undefined}
      className={cn(
        'grid grid-rows-[1fr] overflow-hidden transition-[grid-template-rows,opacity] duration-fold ease-spring-bounce',
        'data-leaving:opacity-0 data-leaving:duration-fold-sm data-leaving:ease-spring motion-safe:data-leaving:grid-rows-[0fr]',
        'motion-reduce:duration-fold-sm motion-reduce:ease-enter',
        presence.entering && 'starting:opacity-0 motion-safe:starting:grid-rows-[0fr]',
      )}>
      {/* min-h-0: grid items default to min-height:auto and would refuse to collapse to 0fr. */}
      <div className='min-h-0 overflow-hidden'>
        {/* A margin on the child, not padding on the grid item: padding floors the grid track and the fold stalls
          before unmount. */}
        <div
          className={cn(
            'my-card-band flex h-control-sm items-center justify-end gap-related px-card-text',
            collapse === null
              ? 'mt-[calc(var(--spacing-card-band)+var(--spacing-card-inset))]'
              : 'mb-[calc(var(--spacing-card-band)+var(--spacing-card-inset))]',
            className,
          )}
          {...props}>
          {children}
        </div>
      </div>
    </div>
  );
}

/** In a `CollapsibleCard` it names the toggle: its `id` is the card's. */
function CardTitle({ className, ...props }: ComponentProps<'h2'>) {
  const inCard = use(CardContext);
  const collapse = use(CardCollapseContext);
  return (
    <h2
      data-slot='card-title'
      id={collapse?.titleId}
      className={cn(
        inCard ? 'text-subheading' : 'text-heading',
        'text-balance group-data-[intent=destructive]/card:text-destructive group-data-[intent=warning]/card:text-warning',
        className,
      )}
      {...props}
    />
  );
}

type CardTitleFieldProps = Omit<ComponentProps<'h2'>, 'children'> & {
  readonly value: string;
  /** Enter or leaving the field, with the trimmed text, only when it is not empty and differs from `value`. */
  readonly onValueCommit: (value: string) => void;
  /** Names the field; the button reads it before the value. */
  readonly 'aria-label': string;
  readonly placeholder?: string;
};

/**
 * A title the user renames in place: a ghost button (the name, a pencil) that turns into a bare field on click. Enter
 * or leaving the field commits, Escape puts `value` back. Both overhang the title's 24px line, so the band keeps its
 * height, and set their text on a field's text edge (`item` in), over the fields of a list below. In a
 * `CollapsibleCard` it names the toggle.
 */
function CardTitleField({
  value,
  onValueCommit,
  'aria-label': label,
  placeholder,
  className,
  ...props
}: CardTitleFieldProps) {
  const collapse = use(CardCollapseContext);
  const labelId = useId();
  const valueId = useId();
  const titleId = collapse?.titleId ?? valueId;
  const [draft, setDraft] = useState<string | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  // Enter and Escape hand focus back to the button; a click elsewhere keeps it where it went.
  const refocus = useRef(false);
  const cancelled = useRef(false);

  useLayoutEffect(() => {
    if (draft !== null || !refocus.current) return;
    refocus.current = false;
    buttonRef.current?.focus();
  }, [draft]);

  const finish = (text: string) => {
    const trimmed = text.trim();
    if (!cancelled.current && trimmed !== '' && trimmed !== value) onValueCommit(trimmed);
    cancelled.current = false;
    setDraft(null);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Enter' || event.key === 'Escape') {
      event.preventDefault();
      cancelled.current = event.key === 'Escape';
      refocus.current = true;
      event.currentTarget.blur();
    }
  };

  return (
    <h2
      data-slot='card-title-field'
      // Zero wide to the header, which wraps its actions by the title's width: an input is ~20 characters wide
      // whatever it holds, and the actions would jump a line on every click. It fills what the actions leave.
      className={cn('w-0 min-w-full text-subheading', className)}
      {...props}>
      {draft === null ? (
        <Button
          ref={buttonRef}
          type='button'
          intent='neutral'
          emphasis='ghost'
          size='sm'
          aria-labelledby={`${labelId} ${titleId}`}
          onClick={() => setDraft(value)}
          // The button's 1px border and `item - 1px` padding put the text where a field's is.
          className='-my-[calc((var(--spacing-control-sm)-1.5rem)/2)] max-w-full ps-[calc(var(--spacing-item)-1px)] text-subheading'>
          <span id={labelId} className='sr-only'>
            {label}
          </span>
          <span id={titleId} className='truncate'>
            {value}
          </span>
          <IconPencil aria-hidden data-icon='inline-end' className='size-icon-sm text-muted-foreground' />
        </Button>
      ) : (
        <input
          id={titleId}
          autoFocus
          aria-label={label}
          placeholder={placeholder}
          autoComplete='off'
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onFocus={(event) => {
            const end = event.currentTarget.value.length;
            event.currentTarget.setSelectionRange(end, end);
          }}
          onBlur={(event) => finish(event.currentTarget.value)}
          onKeyDown={handleKeyDown}
          className='-my-[calc((var(--spacing-control-sm)-1.5rem)/2)] h-control-sm w-full min-w-0 bg-transparent ps-item outline-none'
        />
      )}
    </h2>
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
 * The card's panel: padded `container`, and it clips what it holds to its corners. A part that runs to the edge or
 * pads itself marks its root `data-edge` (`ItemList`, a `flush` `Accordion`, `Command`, `Empty`) and sits in it
 * unpadded. An `--edge` border inside the box (`bg-clip-padding` keeps the fill off it), `shadow-card`; `rounded-inner`
 * in a `Card`, `rounded-card` alone. `overflow-clip`, not `overflow-hidden`: a hidden box still scrolls when focus
 * moves into a clipped part, and a clip is no scroll container, so `sticky` inside keeps working.
 */
function CardContent({ className, render, ...props }: useRender.ComponentProps<'div'>) {
  const inCard = use(CardContext);
  const collapse = use(CardCollapseContext);
  const presence = usePresence<HTMLDivElement>(collapse?.open ?? true);
  const content = useRender({
    defaultTagName: 'div',
    render,
    state: { slot: 'card-content', surface: 'card' },
    props: mergeProps<'div'>(
      {
        className: cn(
          'overflow-clip border border-(--edge) bg-card bg-clip-padding p-container shadow-card',
          'has-[>[data-edge]]:p-0',
          inCard ? ['grow rounded-inner', collapse !== null && 'mb-card-inset'] : 'rounded-card',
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

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, CardTitleField, CollapsibleCard };
