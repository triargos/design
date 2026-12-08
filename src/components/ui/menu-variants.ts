import { cva } from 'class-variance-authority';

/**
 * A row in a menu, select or combobox list, highlighted by pointer or keyboard, `rounded-inner` (`popup-inset` in);
 * icons muted unless they set a color. `indicator` places the check or dot: `gutter` leaves the left gutter for an
 * absolutely placed one, `column` leads with an icon-wide grid column. `destructive`: the row and its icon take the
 * destructive hue; highlighted, its subtle fill.
 */
const menuItemVariants = cva(
  "cursor-default items-center gap-related rounded-inner py-[calc((var(--spacing-menu-item)-var(--text-control--line-height))/2)] text-control outline-hidden select-none data-disabled:pointer-events-none data-disabled:text-disabled-foreground data-highlighted:bg-highlight data-highlighted:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-icon",
  {
    variants: {
      intent: {
        neutral: '',
        destructive:
          'text-destructive data-highlighted:bg-destructive-subtle data-highlighted:text-destructive *:[svg]:text-destructive!',
      },
      indicator: {
        none: 'relative flex px-menu-item-pad',
        gutter:
          'relative flex pr-menu-item-pad pl-[calc(var(--spacing-menu-item-pad)+var(--spacing-icon)+var(--spacing-related))]',
        column: 'grid w-full grid-cols-[var(--spacing-icon)_minmax(0,1fr)] px-menu-item-pad',
      },
    },
    compoundVariants: [
      {
        intent: 'neutral',
        indicator: ['none', 'column'],
        className: "[&_svg:not([class*='text-'])]:text-muted-foreground",
      },
    ],
    defaultVariants: { intent: 'neutral', indicator: 'none' },
  },
);

/** A heading over a group of menu rows, on the rows' text edge. */
const menuLabelVariants = cva(
  'px-menu-item-pad pt-[calc((var(--spacing-menu-item)-var(--text-control--line-height))/2)] pb-[calc((var(--spacing-menu-item)-var(--text-control--line-height))/4)] text-caption font-medium text-muted-foreground',
);

export { menuItemVariants, menuLabelVariants };
