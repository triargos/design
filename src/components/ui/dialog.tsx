import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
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

function DialogTrigger(props: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot='dialog-trigger' {...props} />;
}

function DialogClose(props: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot='dialog-close' {...props} />;
}

interface DialogContentProps extends DialogPrimitive.Popup.Props, Pick<DialogPrimitive.Portal.Props, 'container'> {
  /** The ✕ in the corner. Off when a footer action is the way out. */
  showCloseButton?: boolean;
  /** The ✕'s accessible name. */
  closeLabel?: string;
  /** Width from `sm` up: `sm` 24rem · `default` 28rem · `lg` 42rem · `xl` 56rem. Below `sm`, the screen minus 2rem. */
  size?: 'sm' | 'default' | 'lg' | 'xl';
}

/**
 * A modal: one popup surface, `DialogHeader` and `DialogBody` on it `container` in (24 on a modal), `DialogFooter` the
 * actions at the end, on the same surface. The body scrolls when the dialog meets the screen's height.
 * `AlertDialog` and `Sheet` share these parts (`modal.tsx`).
 * A form wraps `DialogBody` and `DialogFooter` (`className='contents'`). A confirmation is an `AlertDialog`.
 */
function DialogContent({
  className,
  children,
  showCloseButton = true,
  closeLabel,
  container,
  size = 'default',
  ...props
}: DialogContentProps) {
  const content = usePreservedContent(children);
  return (
    <DialogPrimitive.Portal data-slot='dialog-portal' container={container}>
      <ModalBackdrop data-slot='dialog-overlay' />
      <DialogPrimitive.Popup
        data-slot='dialog-content'
        data-surface='popup'
        data-size={size}
        className={cn(
          modalPopupVariants({ closeButton: showCloseButton }),
          'fixed top-[round(50%,1px)] left-[round(50%,1px)] z-50 w-full translate-x-[round(-50%,1px)] translate-y-[round(-50%,1px)] rounded-dialog duration-modal ease-enter data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-97 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-97 motion-reduce:data-closed:zoom-out-100 motion-reduce:data-open:zoom-in-100',
          'max-h-[calc(100dvh-2rem)] max-w-[calc(100%-2rem)] sm:min-w-min',
          { sm: 'sm:max-w-sm', default: 'sm:max-w-md', lg: 'sm:max-w-2xl', xl: 'sm:max-w-4xl' }[size],
          className,
        )}
        {...props}>
        {content}
        {showCloseButton && <ModalCloseButton data-slot='dialog-close' closeLabel={closeLabel} />}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

function DialogHeader(props: React.ComponentProps<'div'>) {
  return <ModalHeader data-slot='dialog-header' {...props} />;
}

function DialogBody(props: React.ComponentProps<'div'>) {
  return <ModalBody data-slot='dialog-body' {...props} />;
}

function DialogFooter(props: React.ComponentProps<'div'>) {
  return <ModalFooter data-slot='dialog-footer' {...props} />;
}

function DialogTitle(props: DialogPrimitive.Title.Props) {
  return <ModalTitle data-slot='dialog-title' {...props} />;
}

function DialogDescription(props: DialogPrimitive.Description.Props) {
  return <ModalDescription data-slot='dialog-description' {...props} />;
}

export {
  ModalRoot as Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
};
