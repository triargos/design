import { cva } from 'class-variance-authority';
import * as React from 'react';

import { Button } from '~/components/ui/button';
import { InputSeatContext } from '~/components/ui/input';
import { useFocusAfterCommit } from '~/hooks/use-focus-after-commit';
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

type InlineEditProps = Omit<React.ComponentProps<'div'>, 'children'> & {
  readonly value: string;
  /** Enter or leaving the field, with the trimmed text, only when it is not empty and differs from `value`. */
  readonly onValueCommitted: (value: string) => void;
  /** Names the field, and describes the button at rest. */
  readonly 'aria-label': string;
  readonly placeholder?: string;
  /** After the value at rest (a pencil), muted at `icon-sm`; gone while editing. */
  readonly icon?: React.ReactNode;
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
  onValueCommitted,
  'aria-label': label,
  placeholder,
  icon,
  className,
  ...props
}: InlineEditProps) {
  const seat = React.use(InputSeatContext);
  const kind = seat?.kind ?? 'none';
  const labelId = React.useId();
  const ownValueId = React.useId();
  // As a `CollapsibleCard`'s title, the card's id: the toggle reads its name from it.
  const valueId = (seat?.kind === 'title' && seat.titleId) || ownValueId;
  const [draft, setDraft] = React.useState<string | null>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const cancelled = React.useRef(false);
  const focusAfterCommit = useFocusAfterCommit();

  const finish = (text: string) => {
    const trimmed = text.trim();
    if (!cancelled.current && trimmed !== '' && trimmed !== value) onValueCommitted(trimmed);
    cancelled.current = false;
    setDraft(null);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Enter' || event.key === 'Escape') {
      event.preventDefault();
      cancelled.current = event.key === 'Escape';
      // Enter and Escape hand focus back to the button; a click elsewhere keeps it where it went.
      focusAfterCommit(() => buttonRef.current);
      event.currentTarget.blur();
    }
  };

  // As a title the heading holds the value alone: the field's name is the button's description, outside it.
  const Value = kind === 'title' ? 'h2' : React.Fragment;
  return (
    <div
      data-slot='inline-edit'
      // As a title it is zero wide to the header, which wraps its actions by the title's width: a field is ~20
      // characters wide whatever it holds, and the actions would jump a line on every click. It fills what they leave.
      className={cn(kind === 'title' ? 'w-0 min-w-full' : 'min-w-0', className)}
      {...props}>
      {/* Hidden: it only describes the button, and is not read again as text of its own. */}
      <span id={labelId} hidden>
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
            aria-labelledby={valueId}
            aria-describedby={labelId}
            onClick={() => setDraft(value)}
            // The button's 1px border and `item - 1px` padding put the text where a field's is.
            className={cn('max-w-full ps-[calc(var(--spacing-item)-1px)]', inlineEditVariants({ seat: kind }))}>
            <span id={valueId} className='truncate'>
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
            id={valueId}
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
              'h-control-sm w-full min-w-0 bg-transparent ps-item outline-none',
              inlineEditVariants({ seat: kind }),
            )}
          />
        )}
      </Value>
    </div>
  );
}

export { InlineEdit };
