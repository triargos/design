import type { Html } from 'effect/ui/html';
import { Progress as KitProgress, type ProgressProps } from 'effect/ui/kit';

import { dataAttrs } from './data.ts';

type ProgressRoot<M, R> = Html.Element<M, R, Html.EventsOf<'div'>, HTMLDivElement, 'div'>;

/**
 * The kit's `Progress`, drawn as Pavo's (`progress.css`): the label and the value above a track. `props.value` is
 * `null` while indeterminate. The kit's is a headless component, so this returns a child: two in one view each need a
 * `key`, and classes go on the `element` you pass for the root. Without a `label`, name the bar with `ariaLabel`.
 */
export const Progress = <M, R = never>(
  h: Html.H<M>,
  options: {
    readonly key?: string | undefined;
    readonly props: ProgressProps;
    readonly label?: string | undefined;
    readonly ariaLabel?: string | undefined;
    /** Show the value text after the label. */
    readonly showValue?: boolean | undefined;
    /** The root to draw on: `h.div` with classes of your own. */
    readonly element?: ProgressRoot<M, R> | undefined;
  },
) =>
  KitProgress(h, {
    key: options.key,
    props: options.props,
    view: (progress) =>
      progress
        .root(
          (options.element ?? (h.div as ProgressRoot<M, R>)).attrs({
            'aria-label': options.ariaLabel,
            ...dataAttrs({ slot: 'progress' }),
          }),
        )
        .children(
          options.label !== undefined &&
            progress.label(h.span.attrs(dataAttrs({ slot: 'progress-label' }))).children(options.label),
          options.showValue === true && progress.value(h.span.attrs(dataAttrs({ slot: 'progress-value' }))),
          progress
            .track(h.div.attrs(dataAttrs({ slot: 'progress-track' })))
            .children(progress.indicator(h.div.attrs(dataAttrs({ slot: 'progress-indicator' })))),
        ),
  });
