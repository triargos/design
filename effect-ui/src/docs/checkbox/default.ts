import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Checkbox } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ Toggled: { checked: Schema.Boolean } });

/** A checkbox with no visible label: `aria-label` names it. */
export default Html.component({
  name: 'CheckboxDefault',
  model: Schema.Struct({ checked: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ checked: true }),
  update: { Toggled: ($, { checked }) => $.evolve({ checked }) },
  view: (h, model) =>
    Checkbox(h, {
      element: h.button.attr('aria-label', 'Select task'),
      props: { checked: model.checked },
      onToggle: ({ checked }) => Message.Toggled({ checked }),
    }),
});
