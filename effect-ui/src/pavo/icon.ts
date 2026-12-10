import type { Html } from 'effect/ui/html';

import { cn } from './cn.ts';

type IconTag = 'path' | 'circle' | 'rect' | 'line' | 'polyline' | 'polygon' | 'ellipse';

/**
 * A Tabler outline icon as data: the `[tag, attributes]` list Tabler ships (`@tabler/icons`' `tabler-nodes-outline.json`,
 * or the array in an `@tabler/icons-react` icon file). Add the icons an app uses to `icons.ts`.
 */
export type IconNode = ReadonlyArray<readonly [IconTag, Readonly<Record<string, string>>]>;

export type IconOptions = {
  readonly className?: string | undefined;
  /** `inline-start` / `inline-end` inside a `Button`: the button trims its padding on that side. */
  readonly inline?: 'inline-start' | 'inline-end' | undefined;
  /** A name makes it an image (`role="img"`); without one it is decorative (`aria-hidden`). */
  readonly label?: string | undefined;
};

/** Sized by the part around it (`[&_svg]:size-icon`) unless `className` sets a `size-*`. */
export const Icon = <M>(h: Html.H<M>, node: IconNode, options: IconOptions = {}) =>
  h.svg
    .attrs({
      xmlns: 'http://www.w3.org/2000/svg',
      width: '24',
      height: '24',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'data-icon': options.inline,
      role: options.label === undefined ? undefined : 'img',
      'aria-label': options.label,
      'aria-hidden': options.label === undefined ? 'true' : undefined,
    })
    .class(cn('tabler-icon', options.className))
    .children(node.map(([tag, { key: _key, ...attributes }]) => h[tag].attrs(attributes)));
