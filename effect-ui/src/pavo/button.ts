import type { Html } from 'effect/ui/html';
import { Button as KitButton, type ButtonElement, type ButtonProps } from 'effect/ui/kit';

import { dataAttrs } from './data.ts';
import type { Emphasis, Intent } from './intent.ts';

// Styles: `button.css`, keyed on the data attributes `buttonAttrs` writes.

export type ButtonSize = 'default' | 'xs' | 'sm' | 'lg' | 'icon-sm' | 'icon' | 'icon-lg';

export type ButtonStyle = {
  readonly intent?: Intent | undefined;
  /** `raised` for `neutral` and `solid` for every other intent, by default. */
  readonly emphasis?: Emphasis | undefined;
  readonly size?: ButtonSize | undefined;
  /** No scale on press. */
  readonly static?: boolean | undefined;
};

/**
 * The button's data attributes, for an element that must stay itself but look like a button (a link, a toolbar part):
 * `h.a.attrs({ href, ...buttonAttrs({ intent: 'primary' }) })`.
 */
export const buttonAttrs = (style: ButtonStyle = {}) => {
  const intent = style.intent ?? 'neutral';
  return dataAttrs({
    slot: 'button',
    intent,
    emphasis: style.emphasis ?? (intent === 'neutral' ? 'raised' : 'solid'),
    size: style.size ?? 'default',
    static: style.static,
  });
};

export type ButtonOptions<M, R = never> = ButtonStyle & {
  /** The kit's props: `disabled`, `focusableWhenDisabled`, `type` (`"button"` by default). */
  readonly props?: ButtonProps | undefined;
  /** The message a press sends. Leave it out to handle `click` yourself, or for a submit button. */
  readonly onPress?: NoInfer<M> | undefined;
  /** Another part's `h.button` to draw the button on, such as a tooltip or popover trigger. */
  readonly element?: ButtonElement<M, R> | undefined;
};

/**
 * The kit's `Button`, styled: `Button(h, { intent: 'primary', onPress: Message.ClickedSave() }).children('Save')`.
 * Chain classes on the result; they win over Pavo's.
 */
export const Button = <M, R = never>(h: Html.H<M>, options: ButtonOptions<M, R> = {}) =>
  KitButton(h, {
    element: (options.element ?? (h.button as ButtonElement<M, R>)).attrs(buttonAttrs(options)),
    props: options.props,
    onPress: options.onPress,
  });

/** A link that looks like a button: stays an `<a>` for assistive tech. */
export const ButtonLink = <M>(h: Html.H<M>, options: ButtonStyle & { readonly href: string }) =>
  h.a.attrs({ href: options.href, ...buttonAttrs(options) });
