import type { Html } from 'effect/ui/html';

import { dataAttrs } from './data.ts';

/** A key, as on the keyboard. Styles: `kbd.css`. */
export const Kbd = <M>(h: Html.H<M>) => h.kbd.attrs(dataAttrs({ slot: 'kbd' }));

/** Keys pressed together: `KbdGroup(h).children(Kbd(h).children('⌘'), Kbd(h).children('K'))`. */
export const KbdGroup = <M>(h: Html.H<M>) => h.kbd.attrs(dataAttrs({ slot: 'kbd-group' }));
