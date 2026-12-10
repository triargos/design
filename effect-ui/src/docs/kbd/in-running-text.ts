import { Kbd } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** In a sentence, a key sits on the line of text. */
export default staticExample('KbdInRunningText', (h) =>
  h.p
    .class('text-body text-muted-foreground')
    .children('Press ', Kbd(h).children('⌘'), ' ', Kbd(h).children('K'), ' to search for a task.'),
);
