import { cva } from 'class-variance-authority';
import {
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
  use,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { Button } from '~/components/ui/button';
import { InputSeatContext } from '~/components/ui/input';
import { cn } from '~/lib/utils';

// Button and field overhang the seat's line by (control-sm − line)/2, so the line keeps its height.
const inlineEditVariants = cva('', {
  variants: {
    seat: {
      none: '',
      row: '-my-[calc((var(--spacing-control-sm)-var(--text-body--line-height))/2)]',
      title: '-my-[calc((var(--spacing-control-sm)-1.5rem)/2)] text-subheading',
    },
  },
});

type InlineEditProps = Omit<ComponentProps<'div'>, 'children'> & {
  readonly value: string;
  /** Enter or leaving the field, with the trimmed text, only when it is not empty and differs from `value`. */
  readonly onValueCommit: (value: string) => void;
  /** Names the field, and describes the button at rest. */
  readonly 'aria-label': string;
  readonly placeholder?: string;
  /** After the value at rest (a pencil), muted at `icon-sm`; gone while editing. */
  readonly icon?: ReactNode;
};

/**
 * A value the user edits in place: a ghost button (the value, an optional `icon`) that turns into a bare field on click,
 * the caret at the end. Enter or leaving the field commits, Escape puts `value` back; Enter and Escape hand focus back
 * to the button. Both states put their text on a field's text edge (`item` in).
 *
 * Its seat (`InputSeatContext`) lays it out: in a `CardHeader` it is the title (a heading, the title's type, the toggle's
 * name in a `CollapsibleCard`), in an `ItemContent` a line of the row.
 */
function InlineEdit({
  value,
  onValueCommit,
  'aria-label': label,
  placeholder,
  icon,
  className,
  ...props
}: InlineEditProps) {
  const seat = use(InputSeatContext);
  const kind = seat?.kind ?? 'none';
  const labelId = useId();
  const valueId = useId();
  const titleId = (seat?.kind === 'title' && seat.titleId) || valueId;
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

  // As a title the heading holds the value alone: the field's name is the button's description, outside it.
  const Value = kind === 'title' ? 'h2' : 'div';
  return (
    <div
      data-slot='inline-edit'
      // As a title it is zero wide to the header, which wraps its actions by the title's width: a field is ~20
      // characters wide whatever it holds, and the actions would jump a line on every click. It fills what they leave.
      className={cn(kind === 'title' ? 'w-0 min-w-full' : 'min-w-0', className)}
      {...props}>
      <span id={labelId} className='sr-only'>
        {label}
      </span>
      <Value>
        {draft === null ? (
          <Button
            ref={buttonRef}
            type='button'
            intent='neutral'
            emphasis='ghost'
            size='sm'
            aria-labelledby={titleId}
            aria-describedby={labelId}
            onClick={() => setDraft(value)}
            // The button's 1px border and `item - 1px` padding put the text where a field's is.
            className={cn('max-w-full ps-[calc(var(--spacing-item)-1px)]', inlineEditVariants({ seat: kind }))}>
            <span id={titleId} className='truncate'>
              {value}
            </span>
            {icon !== undefined && (
              <span aria-hidden data-icon='inline-end' className='flex text-muted-foreground [&>svg]:size-icon-sm!'>
                {icon}
              </span>
            )}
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
            className={cn(
              // Focused as a field is, its 1px border and `item - 1px` padding keeping the text in place.
              'h-control-sm w-full min-w-0 rounded-control border border-ring bg-transparent ps-[calc(var(--spacing-item)-1px)] ring-3 ring-ring/24 outline-none',
              inlineEditVariants({ seat: kind }),
            )}
          />
        )}
      </Value>
    </div>
  );
}

export { InlineEdit };
