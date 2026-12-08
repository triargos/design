import { cva } from 'class-variance-authority';

const POPUP_SLIDE =
  'data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2';

/**
 * A floating surface (`bg-popover`) and how it enters and exits (`duration-enter`, `ease-enter`); reduced motion fades
 * only, no zoom and no slide. `menu`: rows `popup-inset` in, scrolling past the window. `listbox`: the list inside pads and scrolls itself. `panel`: free content, `container`
 * in. `tooltip`: a smaller slide; opened by keyboard focus or dismissed (`data-instant`), no animation.
 */
const popupVariants = cva(
  [
    'origin-(--transform-origin) bg-popover text-popover-foreground',
    'duration-enter ease-enter data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95',
    'motion-reduce:data-closed:zoom-out-100 motion-reduce:data-open:zoom-in-100 motion-reduce:data-open:slide-in-from-top-0 motion-reduce:data-open:slide-in-from-left-0',
  ],
  {
    variants: {
      kind: {
        menu: [
          'max-h-(--available-height) min-w-32 overflow-x-hidden overflow-y-auto rounded-popup p-popup-inset shadow-popup outline-none [--outer-inset:var(--spacing-popup-inset)] [--outer-radius:var(--radius-popup)]',
          POPUP_SLIDE,
        ],
        listbox: [
          'rounded-popup shadow-popup [--outer-inset:var(--spacing-popup-inset)] [--outer-radius:var(--radius-popup)]',
          POPUP_SLIDE,
        ],
        panel: [
          'rounded-popup p-container shadow-popup [--outer-inset:var(--spacing-container)] [--outer-radius:var(--radius-popup)]',
          POPUP_SLIDE,
        ],
        tooltip:
          'rounded-tooltip shadow-tooltip data-instant:duration-0 data-[side=bottom]:slide-in-from-top-1 data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1 data-[side=top]:slide-in-from-bottom-1',
      },
    },
  },
);

export { popupVariants };
