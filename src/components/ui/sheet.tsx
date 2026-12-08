import { Dialog as SheetPrimitive } from '@base-ui/react/dialog';
import * as React from 'react';

import {
  ModalBackdrop,
  ModalBody,
  ModalCloseButton,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalRoot,
  ModalTitle,
  modalPopupVariants,
} from '~/components/ui/modal';
import { usePreservedContent } from '~/hooks/use-overlay';
import { cn } from '~/lib/utils';

function SheetTrigger(props: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot='sheet-trigger' {...props} />;
}

function SheetClose(props: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot='sheet-close' {...props} />;
}

/**
 * A side panel in the modal shape: one popup surface, `SheetHeader` and `SheetBody` on it, `SheetFooter` a `muted`
 * band at the bottom; `SheetBody` scrolls between them. Full height and flush on small screens; from `sm` it floats 8px in, like a
 * dialog.
 */
function SheetContent({
  className,
  children,
  side = 'right',
  showCloseButton = true,
  closeLabel,
  container,
  size = 'default',
  ...props
}: SheetPrimitive.Popup.Props &
  Pick<SheetPrimitive.Portal.Props, 'container'> & {
    side?: 'right' | 'left';
    /** The ✕ in the corner. Off when a footer action is the way out. */
    showCloseButton?: boolean;
    /** The ✕'s accessible name. */
    closeLabel?: string;
    /** Width from `sm` up: `default` 24rem · `lg` 28rem. Below `sm`, three quarters of the screen. */
    size?: 'default' | 'lg';
  }) {
  const content = usePreservedContent(children);
  return (
    <SheetPrimitive.Portal data-slot='sheet-portal' container={container}>
      <ModalBackdrop data-slot='sheet-overlay' />
      <SheetPrimitive.Popup
        data-slot='sheet-content'
        data-surface='popup'
        data-side={side}
        data-size={size}
        className={cn(
          modalPopupVariants({ closeButton: showCloseButton }),
          'fixed inset-y-0 z-50 h-full w-3/4 duration-move ease-enter data-closed:animate-out data-closed:fade-out-0 data-open:animate-in data-open:fade-in-0 sm:inset-y-2 sm:h-auto sm:rounded-dialog',
          { default: 'sm:max-w-sm', lg: 'sm:max-w-md' }[size],
          'data-[side=right]:right-0 data-[side=right]:rounded-l-dialog data-[side=right]:data-closed:slide-out-to-right-10 data-[side=right]:data-open:slide-in-from-right-10 sm:data-[side=right]:right-2',
          'data-[side=left]:left-0 data-[side=left]:rounded-r-dialog data-[side=left]:data-closed:slide-out-to-left-10 data-[side=left]:data-open:slide-in-from-left-10 sm:data-[side=left]:left-2',
          // Reduced motion: fade only, no slide.
          'motion-reduce:data-[side=right]:data-closed:slide-out-to-right-0 motion-reduce:data-[side=right]:data-open:slide-in-from-right-0 motion-reduce:data-[side=left]:data-closed:slide-out-to-left-0 motion-reduce:data-[side=left]:data-open:slide-in-from-left-0',
          className,
        )}
        {...props}>
        {content}
        {showCloseButton && <ModalCloseButton data-slot='sheet-close' closeLabel={closeLabel} />}
      </SheetPrimitive.Popup>
    </SheetPrimitive.Portal>
  );
}

function SheetHeader(props: React.ComponentProps<'div'>) {
  return <ModalHeader data-slot='sheet-header' {...props} />;
}

function SheetBody({ className, ...props }: React.ComponentProps<'div'>) {
  return <ModalBody data-slot='sheet-body' className={cn('flex-1', className)} {...props} />;
}

function SheetFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <ModalFooter data-slot='sheet-footer' className={cn('mt-auto', className)} {...props} />;
}

function SheetTitle(props: SheetPrimitive.Title.Props) {
  return <ModalTitle data-slot='sheet-title' {...props} />;
}

function SheetDescription(props: SheetPrimitive.Description.Props) {
  return <ModalDescription data-slot='sheet-description' {...props} />;
}

export {
  ModalRoot as Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
};
