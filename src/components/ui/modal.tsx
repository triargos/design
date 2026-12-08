import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { IconX } from '@tabler/icons-react';
import { cva } from 'class-variance-authority';
import * as React from 'react';

import { Button } from '~/components/ui/button';

import { useLocale } from '~/components/ui/locale';
import { OverlayOpenContext, useOverlayRoot } from '~/hooks/use-overlay';
import { cn } from '~/lib/utils';

/** `sensitive`: it holds input the user would lose, so `closeOverlays` leaves it open and `hasSensitiveOverlay` is true. */
function ModalRoot({
  open,
  defaultOpen,
  onOpenChange,
  actionsRef,
  sensitive = false,
  ...props
}: DialogPrimitive.Root.Props & { sensitive?: boolean }) {
  const overlay = useOverlayRoot({ open, defaultOpen, onOpenChange, actionsRef, sensitive });
  return (
    <OverlayOpenContext value={overlay.open}>
      <DialogPrimitive.Root
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={overlay.onOpenChange}
        actionsRef={overlay.actionsRef}
        {...props}
      />
    </OverlayOpenContext>
  );
}

/** The backdrop's exit holds its last frame (`fill-mode-forwards`), so it doesn't flash back to full blur while a slower popup leaves. */
function ModalBackdrop(props: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      className='fixed inset-0 isolate z-50 bg-black/32 duration-modal ease-enter data-closed:animate-out data-closed:fade-out-0 data-closed:fill-mode-forwards data-open:animate-in data-open:fade-in-0 supports-backdrop-filter:backdrop-blur-sm'
      {...props}
    />
  );
}

const modalPopupVariants = cva(
  [
    // A modal sits `container` 24 in: the room a surface over the page needs.
    'group/modal flex flex-col overflow-hidden bg-popover text-body text-popover-foreground shadow-modal outline-none [--spacing-container:var(--space-6)]',
    'not-has-data-[modal=header]:pt-[calc(var(--spacing-container)-var(--spacing-tight))]',
    // Centered on the title's first line: `container` in, less half the button (`control`) over the title's line.
    '[--modal-close-inset:calc((var(--spacing-control)-var(--text-heading--line-height))/2)]',
    // Under an open nested dialog it steps back: smaller per level, dimmed by an overlay (`after:`).
    'transition-[scale] ease-move data-nested-dialog-open:scale-[calc(1-0.04*var(--nested-dialogs))] motion-reduce:data-nested-dialog-open:scale-100',
    'after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-black/0 after:transition-colors after:duration-modal data-nested-dialog-open:after:bg-black/8',
  ],
  {
    variants: {
      closeButton: {
        // Clears the ✕ (its width less its inset, and 2px); the description below it runs the full width.
        true: '[--modal-title-end:calc(var(--spacing-control)-var(--modal-close-inset)+2px)]',
        false: '[--modal-title-end:0px]',
      },
    },
    defaultVariants: { closeButton: false },
  },
);

/** The ✕ in the corner. */
function ModalCloseButton({ closeLabel, ...props }: DialogPrimitive.Close.Props & { closeLabel?: string | undefined }) {
  const { labels } = useLocale();
  return (
    <DialogPrimitive.Close
      aria-label={closeLabel ?? labels.close}
      render={
        <Button
          emphasis='ghost'
          size='icon'
          className='absolute top-[calc(var(--spacing-container)-var(--modal-close-inset))] right-[calc(var(--spacing-container)-var(--modal-close-inset))]'
        />
      }
      {...props}>
      <IconX />
    </DialogPrimitive.Close>
  );
}

function ModalHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-modal='header'
      className={cn(
        // `section` to a body; the body's `pt-tight` (room for a focus ring) is part of that gap.
        'flex flex-col gap-tight p-container group-has-data-[modal=body]/modal:pb-[calc(var(--spacing-section)-var(--spacing-tight))]',
        className,
      )}
      {...props}
    />
  );
}

function ModalBody({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-modal='body'
      className={cn(
        // `pt-tight` leaves room for a field's focus ring at the scroll edge; without a header, the content pads the rest.
        // A part that runs to the edge (`data-edge`: a `flush` accordion) sits in it without inline padding.
        'flex min-h-0 flex-col gap-section overflow-y-auto px-container pt-tight pb-container has-[>[data-edge]]:px-0',
        className,
      )}
      {...props}
    />
  );
}

function ModalFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'flex shrink-0 flex-col-reverse gap-related border-t bg-muted px-container py-section sm:flex-row sm:justify-end',
        className,
      )}
      {...props}
    />
  );
}

function ModalTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      className={cn('pr-(--modal-title-end) text-heading font-medium text-balance', className)}
      {...props}
    />
  );
}

function ModalDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      className={cn(
        'text-body text-pretty text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground',
        className,
      )}
      {...props}
    />
  );
}

export {
  ModalBackdrop,
  ModalBody,
  ModalCloseButton,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalRoot,
  ModalTitle,
  modalPopupVariants,
};
