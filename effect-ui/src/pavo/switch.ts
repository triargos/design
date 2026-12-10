import type { Html } from 'effect/ui/html';
import { Switch as KitSwitch, type SwitchButton, type SwitchProps } from 'effect/ui/kit';

import { dataAttrs } from './data.ts';

/**
 * The kit's `Switch`, styled (`switch.css`): a flat track with a thumb `--switch-inset` in. Off: a 14% `foreground`
 * veil and a white thumb; on: the brand fill. A press stretches the thumb toward the other side. Returns the root
 * `<button role="switch">` builder, so chain its name (`.attr('aria-label', …)`), or draw it on a `Field`'s control:
 * `Switch(h, { element: field.control(h.button), props, onToggle })`.
 */
export const Switch = <M, R = never>(
  h: Html.H<M>,
  options: {
    readonly props: SwitchProps;
    readonly onToggle?: ((event: { readonly checked: boolean }) => NoInfer<M> | undefined) | undefined;
    readonly element?: SwitchButton<M, R> | undefined;
    readonly size?: 'default' | 'sm' | undefined;
  },
) =>
  KitSwitch(h, {
    props: options.props,
    onToggle: options.onToggle,
    view: (parts) =>
      parts
        .root(
          (options.element ?? (h.button as SwitchButton<M, R>)).attrs(
            dataAttrs({ slot: 'switch', size: options.size ?? 'default' }),
          ),
        )
        .children(parts.thumb(h.span.attrs(dataAttrs({ slot: 'switch-thumb' })))),
  });
