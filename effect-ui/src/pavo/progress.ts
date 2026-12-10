import type { Html } from 'effect/ui/html';
import { Progress as KitProgress, type ProgressProps } from 'effect/ui/kit';

import { cn } from './cn.ts';

/**
 * The kit's `Progress`, drawn as Pavo's: the label and the value above a track. Called as the kit's (`props.value`,
 * `null` while indeterminate), minus `view`, plus the `label` text and `showValue`. Headless, so two in one view each
 * need a `key`. Without a `label`, name the bar with `ariaLabel`.
 */
export const Progress = <M>(
  h: Html.H<M>,
  options: {
    readonly key?: string | undefined;
    readonly props: ProgressProps;
    readonly label?: string | undefined;
    readonly ariaLabel?: string | undefined;
    /** Show the value text after the label. */
    readonly showValue?: boolean | undefined;
    readonly className?: string | undefined;
  },
) =>
  KitProgress(h, {
    key: options.key,
    props: options.props,
    view: (progress) =>
      progress
        .root(
          h.div
            .attrs({ 'data-slot': 'progress', 'aria-label': options.ariaLabel })
            .class(cn('flex flex-wrap items-center gap-related', options.className)),
        )
        .children(
          options.label !== undefined &&
            progress.label(h.span.attr('data-slot', 'progress-label').class('text-label')).children(options.label),
          options.showValue === true &&
            progress.value(
              h.span.attr('data-slot', 'progress-value').class('ml-auto text-body text-muted-foreground tabular-nums'),
            ),
          progress
            .track(
              h.div
                .attr('data-slot', 'progress-track')
                .class('relative flex h-track w-full items-center overflow-x-hidden rounded-track bg-muted'),
            )
            .children(
              progress.indicator(
                h.div
                  .attr('data-slot', 'progress-indicator')
                  .class(
                    'h-full rounded-track bg-primary-solid transition-[width] duration-move ease-move motion-reduce:transition-none',
                  ),
              ),
            ),
        ),
  });
