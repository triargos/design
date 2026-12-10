import { Progress } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** Known progress, like an upload: a 4px track, the brand fill for what is done. */
export default staticExample('ProgressDefault', (h) =>
  Progress(h, { props: { value: 35 }, ariaLabel: 'Upload', element: h.div.class('w-80') }),
);
