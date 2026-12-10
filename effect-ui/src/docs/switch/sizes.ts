import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Switch } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({
  ToggledSmall: { checked: Schema.Boolean },
  ToggledDefault: { checked: Schema.Boolean },
});

/** `default` 20×36 · `sm` 16×28 */
export default Html.component({
  name: 'SwitchSizes',
  model: Schema.Struct({ small: Schema.Boolean, default: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ small: true, default: true }),
  update: {
    ToggledSmall: ($, { checked }) => $.evolve({ small: () => checked }),
    ToggledDefault: ($, { checked }) => $.evolve({ default: () => checked }),
  },
  view: (h, model) =>
    h.div.class('flex items-center gap-4').children(
      Switch(h, {
        size: 'sm',
        props: { checked: model.small },
        onToggle: ({ checked }) => Message.ToggledSmall({ checked }),
      }).attr('aria-label', 'Small'),
      Switch(h, {
        props: { checked: model.default },
        onToggle: ({ checked }) => Message.ToggledDefault({ checked }),
      }).attr('aria-label', 'Default'),
    ),
});
