import { Kbd } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** A key on the keyboard: 20px high, `rounded-control-xs`. */
export default staticExample('KbdDefault', (h) =>
  h.div
    .class('flex items-center gap-2')
    .children(['⌘', 'K', 'Esc', 'Enter'].map((key) => Kbd(h).key(key).children(key))),
);
