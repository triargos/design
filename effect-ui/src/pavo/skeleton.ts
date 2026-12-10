import type { Html } from 'effect/ui/html';

import { cn } from './cn.ts';

const skeletonClass = (className: string | undefined) =>
  cn('block animate-skeleton rounded-control-xs bg-skeleton', className);

/**
 * A loading region in the shape of its content, pulsing in opacity. The React kit restarts each pulse on the document
 * timeline so late skeletons pulse in step; that needs a mount here and is left out.
 */
export const Skeleton = <M>(h: Html.H<M>, options: { readonly className?: string | undefined } = {}) =>
  h.div.attr('data-slot', 'skeleton').class(skeletonClass(options.className));

/** A `Skeleton` that sits inside a `<p>`. */
export const SkeletonInline = <M>(h: Html.H<M>, options: { readonly className?: string | undefined } = {}) =>
  h.span.attr('data-slot', 'skeleton').class(skeletonClass(options.className));
