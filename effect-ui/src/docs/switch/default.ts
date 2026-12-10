import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Switch } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ Toggled: { checked: Schema.Boolean } });

/** A switch with no visible label: `aria-label` names it. */
export default Html.component({
  name: 'SwitchDefault',
  model: Schema.Struct({ active: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ active: true }),
  update: {
    Toggled: ($, { checked }) => $.evolve({ active: () => checked }),
  },
  view: (h, model) =>
    Switch(h, {
      props: { checked: model.active },
      onToggle: ({ checked }) => Message.Toggled({ checked }),
    }).attr('aria-label', 'Active'),
});
