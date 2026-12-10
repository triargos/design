import type { Html } from 'effect/ui/html';
import { Switch as KitSwitch, type SwitchButton, type SwitchProps } from 'effect/ui/kit';

import { cn } from './cn.ts';

/**
 * The kit's `Switch`, styled: a flat track with a thumb `--switch-inset` in. Off: a 14% `foreground` veil and a white
 * thumb; on: the brand fill. A press stretches the thumb toward the other side. Called as the kit's, plus `size`, minus
 * `view`. Returns the root `<button role="switch">` builder, so chain its name (`.attr('aria-label', …)`), or draw it on
 * a `Field`'s control: `Switch(h, { element: field.control(h.button), props, onToggle })`.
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
          (options.element ?? (h.button as SwitchButton<M, R>))
            .attrs({ 'data-slot': 'switch', 'data-size': options.size ?? 'default' })
            .class(
              cn(
                'peer group/switch relative inline-flex shrink-0 items-center rounded-track bg-foreground/14 p-(--switch-inset) outline-none',
                '[--switch-stretch:0px] data-[size=default]:[--thumb-size:var(--switch-thumb)] data-[size=sm]:[--thumb-size:var(--switch-thumb-sm)]',
                'data-[size=default]:[--track:var(--switch-width)] data-[size=sm]:[--track:var(--switch-width-sm)]',
                'h-[calc(var(--thumb-size)+var(--switch-inset)*2)] w-(--track)',
                'transition-[background-color,box-shadow] duration-feedback',
                'after:absolute after:-inset-x-3 after:-inset-y-2',
                'not-data-disabled:hover:bg-foreground/20 not-data-disabled:active:[--switch-stretch:--spacing(1)]',
                'data-checked:bg-primary-solid not-data-disabled:data-checked:hover:bg-[color-mix(in_oklch,var(--primary-solid),black_8%)]',
                'focus-visible:ring-3 focus-visible:inset-ring focus-visible:ring-ring/24 focus-visible:inset-ring-ring',
                'group-has-[:focus-visible]/field-label:ring-0',
                'aria-invalid:inset-ring aria-invalid:inset-ring-destructive-border focus-visible:aria-invalid:ring-destructive/16',
                'data-disabled:cursor-not-allowed data-disabled:bg-disabled',
              ),
            ),
        )
        .children(
          parts.thumb(
            h.span
              .attr('data-slot', 'switch-thumb')
              .class(
                'pointer-events-none block h-(--thumb-size) w-[calc(var(--thumb-size)+var(--switch-stretch))] rounded-track bg-thumb shadow-thumb',
                'transition-[width,translate,background-color] duration-move ease-move motion-reduce:transition-none',
                'data-checked:translate-x-[calc(var(--track)-var(--switch-inset)*2-var(--thumb-size)-var(--switch-stretch))] data-checked:bg-primary-solid-foreground',
                'group-data-disabled/switch:bg-disabled-foreground group-data-disabled/switch:data-checked:bg-disabled-foreground',
              ),
          ),
        ),
  });
