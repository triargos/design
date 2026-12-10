import { Button } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** No options: `neutral`/`raised`, every ordinary action. */
export default staticExample('ButtonDefault', (h) => Button(h).children('Edit project'));
