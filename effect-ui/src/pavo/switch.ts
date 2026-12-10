import type { Html } from 'effect/ui/html';
import { Switch as KitSwitch } from 'effect/ui/kit';

import { cn } from './cn.ts';

/**
 * A flat track with a thumb `--switch-inset` in. Off: a 14% `foreground` veil and a white thumb; on: the brand fill.
 * A press stretches the thumb toward the other side. Returns the root `<button role="switch">` builder, so chain its
 * name: `.attr('aria-label', 'Notifications')`, or put it in a `<label>` / give it an `id` for a `FieldLabel`.
 */
export const Switch = <M>(
  h: Html.H<M>,
  options: {
    readonly checked: boolean;
    readonly onToggle?: ((checked: boolean) => M | undefined) | undefined;
    readonly disabled?: boolean | undefined;
    readonly readOnly?: boolean | undefined;
    readonly required?: boolean | undefined;
    readonly name?: string | undefined;
    readonly size?: 'default' | 'sm' | undefined;
    readonly className?: string | undefined;
  },
) => {
  const { onToggle } = options;
  return KitSwitch(h, {
    props: {
      checked: options.checked,
      disabled: options.disabled,
      readOnly: options.readOnly,
      required: options.required,
      name: options.name,
    },
    onToggle: onToggle === undefined ? undefined : ({ checked }) => onToggle(checked),
    view: (parts) =>
      parts
        .root(
          h.button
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
                options.className,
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
};
