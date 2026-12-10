import { Spinner } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** The spinner alone, in `currentColor`; give it a text level. Still with reduced motion. */
export default staticExample('SpinnerDefault', (h) => h.span.class('text-muted-foreground').children(Spinner(h)));
