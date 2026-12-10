import type { Html } from 'effect/ui/html';

import type { ButtonStyle } from './button.ts';
import { dataAttrs } from './data.ts';
import type { Intent } from './intent.ts';

// Styles: `alert.css`. The root reads its parts (`:has([data-slot=alert-action])`), so the layout needs no props.

export type AlertIntent = Exclude<Intent, 'primary'>;

/** A notice inside a page, always `subtle`: `info` by default, `neutral` for an aside that is not news. */
export const Alert = <M>(h: Html.H<M>, options: { readonly intent?: AlertIntent | undefined } = {}) =>
  h.div.attrs(dataAttrs({ slot: 'alert', intent: options.intent ?? 'info', emphasis: 'subtle' }));

export const AlertContent = <M>(h: Html.H<M>) => h.div.attrs(dataAttrs({ slot: 'alert-content' }));

export const AlertAction = <M>(h: Html.H<M>) => h.div.attrs(dataAttrs({ slot: 'alert-action' }));

/**
 * The style an alert's buttons take: the alert's intent, solid, at `sm`. The React kit passes it down through context;
 * spread it into the `Button`: `Button(h, { ...alertActionButton('warning'), onPress })`.
 */
export const alertActionButton = (intent: AlertIntent = 'info'): ButtonStyle => ({
  intent,
  emphasis: 'solid',
  size: 'sm',
});
