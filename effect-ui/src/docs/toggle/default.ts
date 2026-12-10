import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Icon, Toggle } from '../../pavo/index.ts';
import { IconArchive } from './icons.ts';

const Message = UiSchema.TaggedEnum({ Toggled: { pressed: Schema.Boolean } });

/** A filter that stays on: `pressed` + `onToggle`. */
export default Html.component({
  name: 'ToggleDefault',
  model: Schema.Struct({ archived: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ archived: false }),
  update: {
    Toggled: ($, { pressed }) => $.evolve({ archived: () => pressed }),
  },
  view: (h, model) =>
    Toggle(h, {
      props: { pressed: model.archived },
      onToggle: ({ pressed }) => Message.Toggled({ pressed }),
    }).children(Icon(h, IconArchive, { inline: 'inline-start' }), 'Archived'),
});
