import { Icon, Toggle } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';
import { IconArchive } from './icons.ts';

/** `disabled`, off and pressed. */
export default staticExample('ToggleDisabled', (h) =>
  h.div
    .class('flex flex-wrap items-center gap-2')
    .children(
      Toggle(h, { props: { pressed: false, disabled: true } }).children(
        Icon(h, IconArchive, { inline: 'inline-start' }),
        'Archived',
      ),
      Toggle(h, { props: { pressed: true, disabled: true } }).children(
        Icon(h, IconArchive, { inline: 'inline-start' }),
        'Archived',
      ),
    ),
);
