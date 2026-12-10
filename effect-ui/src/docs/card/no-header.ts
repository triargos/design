import { CardContent } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** `CardContent` alone: a surface of its own, no shell. */
export default staticExample('CardNoHeader', (h) =>
  CardContent(h)
    .class('w-full max-w-xl')
    .children(h.p.class('text-body text-muted-foreground').children('A card without a header.')),
);
