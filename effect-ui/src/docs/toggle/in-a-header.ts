import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Icon, IconSearch, Toggle } from '../../pavo/index.ts';
import { IconArchive } from './icons.ts';

const Message = UiSchema.TaggedEnum({ Toggled: { pressed: Schema.Boolean } });

/** A page header filter next to the search: the list shows archived projects while it is pressed. */
export default Html.component({
  name: 'ToggleInAHeader',
  model: Schema.Struct({ archived: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ archived: false }),
  update: {
    Toggled: ($, { pressed }) => $.evolve({ archived: () => pressed }),
  },
  view: (h, model) =>
    h.div.class('flex w-full max-w-xl flex-wrap items-center justify-between gap-related').children(
      h.h2.class('text-heading').children(model.archived ? 'Archived projects' : 'Projects'),
      h.div.class('flex items-center gap-related').children(
        // The search field, with a leading icon (React's `InputGroup`, not ported yet).
        h.label
          .class(
            'field-surface field-surface-within flex h-control w-56 cursor-text items-center gap-icon-gap px-(--field-text-pad) text-control',
          )
          .children(
            Icon(h, IconSearch).class('size-icon shrink-0 text-muted-foreground'),
            h.input
              .class('h-full w-full min-w-0 flex-1 bg-transparent p-0 outline-none placeholder:text-faint-foreground')
              .attrs({ placeholder: 'Search projects', 'aria-label': 'Search projects' }),
          ),
        Toggle(h, {
          props: { pressed: model.archived },
          onToggle: ({ pressed }) => Message.Toggled({ pressed }),
        }).children(Icon(h, IconArchive, { inline: 'inline-start' }), 'Archived'),
      ),
    ),
});
