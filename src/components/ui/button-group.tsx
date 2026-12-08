import { cva } from 'class-variance-authority';
import * as React from 'react';

import { type ButtonGroupOrientation, type ButtonGroupPosition, ButtonGroupSeatContext } from '~/components/ui/button';
import { Separator } from '~/components/ui/separator';

import { cn } from '~/lib/utils';

const buttonGroupVariants = cva('flex w-fit items-stretch', {
  variants: {
    orientation: {
      horizontal:
        '[&>[data-slot]:not([data-slot=button]):has(~[data-slot])]:rounded-r-none [&>[data-slot]~[data-slot]:not([data-slot=button])]:rounded-l-none [&>[data-slot]~[data-slot]:not([data-slot=button])]:border-l-0',
      vertical:
        'flex-col [&>[data-slot]:not([data-slot=button]):has(~[data-slot])]:rounded-b-none [&>[data-slot]~[data-slot]:not([data-slot=button])]:rounded-t-none [&>[data-slot]~[data-slot]:not([data-slot=button])]:border-t-0',
    },
  },
});

function positionFromIndex({ index, count }: { index: number; count: number }): ButtonGroupPosition {
  if (count === 1) return 'only';
  if (index === 0) return 'first';
  return index === count - 1 ? 'last' : 'middle';
}

/**
 * Buttons that act on one thing: inner corners go square, the outer ends keep the buttons' radius. Each child learns
 * its seat (`ButtonGroupSeatContext`); a `Button` squares its corners from it and stays full size on press, as a shrunk
 * button would open a gap at the seam. Other controls with a `data-slot` are squared by the group.
 */
function ButtonGroup({
  className,
  orientation = 'horizontal',
  children,
  ...props
}: React.ComponentProps<'div'> & { orientation?: ButtonGroupOrientation }) {
  const items = React.Children.toArray(children);
  return (
    <div
      role='group'
      data-slot='button-group'
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}>
      {items.map((item, index) => (
        <ButtonGroupSeatContext
          key={React.isValidElement(item) ? item.key : index}
          value={{ orientation, position: positionFromIndex({ index, count: items.length }) }}>
          {item}
        </ButtonGroupSeatContext>
      ))}
    </div>
  );
}

function ButtonGroupSeparator({
  className,
  orientation = 'vertical',
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot='button-group-separator'
      orientation={orientation}
      className={cn(
        'relative self-stretch bg-border data-[orientation=horizontal]:mx-px data-[orientation=horizontal]:w-auto data-[orientation=vertical]:my-px data-[orientation=vertical]:h-auto',
        className,
      )}
      {...props}
    />
  );
}

export { ButtonGroup, ButtonGroupSeparator };
