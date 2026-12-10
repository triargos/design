import type { Html } from 'effect/ui/html';

import { dataAttrs } from './data.ts';

/**
 * A loading region in the shape of its content, pulsing in opacity: give it a size with `.class()`. The React kit
 * restarts each pulse on the document timeline so late skeletons pulse in step; that needs a mount here and is left
 * out. Styles: `skeleton.css`.
 */
export const Skeleton = <M>(h: Html.H<M>) => h.div.attrs(dataAttrs({ slot: 'skeleton' }));

/** A `Skeleton` that sits inside a `<p>`. */
export const SkeletonInline = <M>(h: Html.H<M>) => h.span.attrs(dataAttrs({ slot: 'skeleton' }));
