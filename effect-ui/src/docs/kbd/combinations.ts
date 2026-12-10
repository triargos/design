import { Kbd, KbdGroup } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** Keys pressed together: `KbdGroup`. */
export default staticExample('KbdCombinations', (h) =>
  KbdGroup(h).children(Kbd(h).children('⌘'), Kbd(h).children('⇧'), Kbd(h).children('P')),
);
