import { AlertDialog as AlertDialogPrimitive } from '@base-ui/react/alert-dialog';
import { cva } from 'class-variance-authority';
import * as React from 'react';

import { Button, type ButtonProps } from '~/components/ui/button';

import {
  ModalBackdrop,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  modalPopupVariants,
} from '~/components/ui/modal';
import { OverlayOpenContext, useOverlayRoot, usePreservedContent } from '~/hooks/use-overlay';
import { cn } from '~/lib/utils';

type AlertDialogSize = 'default' | 'sm';

const AlertDialogSizeContext = React.createContext<AlertDialogSize>('default');

/** `sensitive`: it holds input the user would lose, so `closeOverlays` leaves it open and `hasSensitiveOverlay` is true. */
function AlertDialog({
  open,
  defaultOpen,
  onOpenChange,
  actionsRef,
  sensitive = false,
  ...props
}: AlertDialogPrimitive.Root.Props & { sensitive?: boolean }) {
  const overlay = useOverlayRoot({ open, defaultOpen, onOpenChange, actionsRef, sensitive });
  return (
    <OverlayOpenContext value={overlay.open}>
      <AlertDialogPrimitive.Root
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={overlay.onOpenChange}
        actionsRef={overlay.actionsRef}
        {...props}
      />
    </OverlayOpenContext>
  );
}

function AlertDialogTrigger(props: AlertDialogPrimitive.Trigger.Props) {
  return <AlertDialogPrimitive.Trigger data-slot='alert-dialog-trigger' {...props} />;
}

/**
 * A confirmation in the modal shape: the header holds the question on the popup surface, the footer holds the
 * actions, on the same surface. `size='sm'`: centered, the two actions in equal columns.
 */
function AlertDialogContent({
  className,
  size = 'default',
  container,
  children,
  ...props
}: AlertDialogPrimitive.Popup.Props &
  Pick<AlertDialogPrimitive.Portal.Props, 'container'> & {
    /** `sm`: narrower and centered, the two actions in equal columns. */
    size?: AlertDialogSize;
  }) {
  const content = usePreservedContent(children);
  return (
    <AlertDialogPrimitive.Portal data-slot='alert-dialog-portal' container={container}>
      <ModalBackdrop data-slot='alert-dialog-overlay' />
      <AlertDialogPrimitive.Popup
        data-slot='alert-dialog-content'
        data-surface='popup'
        data-size={size}
        className={cn(
          modalPopupVariants(),
          'fixed top-[round(50%,1px)] left-[round(50%,1px)] z-50 w-full translate-x-[round(-50%,1px)] translate-y-[round(-50%,1px)] rounded-dialog duration-modal ease-enter data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-97 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-97 motion-reduce:data-closed:zoom-out-100 motion-reduce:data-open:zoom-in-100',
          'max-w-[min(20rem,calc(100%-2rem))]',
          { default: 'sm:max-w-sm', sm: '' }[size],
          className,
        )}
        {...props}>
        <AlertDialogSizeContext value={size}>{content}</AlertDialogSizeContext>
      </AlertDialogPrimitive.Popup>
    </AlertDialogPrimitive.Portal>
  );
}

const alertDialogHeaderVariants = cva(
  'grid grid-rows-[auto_1fr] place-items-center gap-tight text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-section',
  {
    variants: {
      size: {
        default:
          'sm:place-items-start sm:text-left sm:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr] sm:[&>[data-slot=alert-dialog-media]]:row-span-2 sm:has-data-[slot=alert-dialog-media]:[&>[data-slot=alert-dialog-title]]:col-start-2',
        sm: '',
      },
    },
  },
);

function AlertDialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  const size = React.use(AlertDialogSizeContext);
  return (
    <ModalHeader
      data-slot='alert-dialog-header'
      className={cn(alertDialogHeaderVariants({ size }), className)}
      {...props}
    />
  );
}

const alertDialogFooterVariants = cva('', {
  variants: {
    size: {
      default: '',
      sm: 'grid grid-cols-2',
    },
  },
});

function AlertDialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
  const size = React.use(AlertDialogSizeContext);
  return (
    <ModalFooter
      data-slot='alert-dialog-footer'
      className={cn(alertDialogFooterVariants({ size }), className)}
      {...props}
    />
  );
}

function AlertDialogMedia({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='alert-dialog-media'
      className={cn(
        "mb-related inline-flex size-control-lg items-center justify-center rounded-control-lg bg-muted *:[svg:not([class*='size-'])]:size-(--alert-dialog-icon)",
        className,
      )}
      {...props}
    />
  );
}

function AlertDialogTitle(props: AlertDialogPrimitive.Title.Props) {
  return <ModalTitle data-slot='alert-dialog-title' {...props} />;
}

function AlertDialogDescription({ className, ...props }: AlertDialogPrimitive.Description.Props) {
  return (
    <ModalDescription
      data-slot='alert-dialog-description'
      className={cn('text-balance md:text-pretty', className)}
      {...props}
    />
  );
}

/** The confirming action; it does not close the dialog by itself, so a pending request can keep it open. */
function AlertDialogAction(props: ButtonProps) {
  return <Button data-slot='alert-dialog-action' {...props} />;
}

/** Always `neutral`/`raised`; `size` matches a smaller action. */
function AlertDialogCancel({ size, ...props }: AlertDialogPrimitive.Close.Props & Pick<ButtonProps, 'size'>) {
  return <AlertDialogPrimitive.Close data-slot='alert-dialog-cancel' render={<Button size={size} />} {...props} />;
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
};
