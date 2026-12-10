import type { Html } from 'effect/ui/html';

import { cn } from './cn.ts';
import { type Intent, intentVariants } from './intent.ts';
import type { ButtonStyle } from './button.ts';

export type AlertIntent = Exclude<Intent, 'primary'>;

/**
 * A notice inside a page, always `subtle`: `info` by default, `neutral` for an aside that is not news. The root reads
 * its parts (`has-data-[slot=…]`), so the layout needs no props.
 */
export const Alert = <M>(
  h: Html.H<M>,
  options: { readonly intent?: AlertIntent | undefined; readonly className?: string | undefined } = {},
) => {
  const intent = options.intent ?? 'info';
  return h.div
    .attrs({ 'data-slot': 'alert', 'data-intent': intent })
    .class(
      cn(
        intentVariants({ intent, emphasis: 'subtle' }),
        'group/alert flex w-full items-center gap-3 rounded-(--alert-radius) p-container text-body data-[intent=neutral]:text-muted-foreground',
        'max-sm:has-data-[slot=alert-action]:flex-col max-sm:has-data-[slot=alert-action]:items-start',
        options.className,
      ),
    );
};

export const AlertContent = <M>(h: Html.H<M>, options: { readonly className?: string | undefined } = {}) =>
  h.div
    .attr('data-slot', 'alert-content')
    .class(cn('min-w-0 flex-1 max-w-prose p-tight text-pretty [text-box:trim-both_cap_alphabetic]', options.className));

export const AlertAction = <M>(h: Html.H<M>, options: { readonly className?: string | undefined } = {}) =>
  h.div.attr('data-slot', 'alert-action').class(cn('shrink-0 max-sm:ms-tight sm:ms-auto', options.className));

/**
 * The style an alert's buttons take: the alert's intent, solid, at `sm`. The React kit passes it down through context;
 * spread it into the `Button`: `Button(h, { ...alertActionButton('warning'), onPress })`.
 */
export const alertActionButton = (intent: AlertIntent = 'info'): ButtonStyle => ({
  intent,
  emphasis: 'solid',
  size: 'sm',
});
