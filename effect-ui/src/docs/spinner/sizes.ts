import { Spinner } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** `size` in pixels: 16 · 20 (the default) · 24 · 32. */
export default staticExample('SpinnerSizes', (h) =>
  h.div
    .class('flex items-center gap-4 text-muted-foreground')
    .children(Spinner(h, { size: 16 }), Spinner(h, { size: 20 }), Spinner(h, { size: 24 }), Spinner(h, { size: 32 })),
);
