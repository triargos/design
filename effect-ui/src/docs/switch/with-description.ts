import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Field, FieldContent, Switch } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ Toggled: { checked: Schema.Boolean } });

/** The label and description in a `FieldContent`, the switch at the end; the description describes the switch. */
export default Html.component({
  name: 'SwitchWithDescription',
  model: Schema.Struct({ digest: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ digest: true }),
  update: {
    Toggled: ($, { checked }) => $.evolve({ digest: () => checked }),
  },
  view: (h, model) =>
    Field(h, {
      key: 'digest',
      props: { orientation: 'horizontal', described: true },
      view: (field) =>
        field
          .root(h.div)
          .class('max-w-md')
          .children(
            FieldContent(h).children(
              field.label(h.label).children('Daily digest'),
              field.description(h.p).children('One email in the morning instead of one per update.'),
            ),
            Switch(h, {
              element: field.control(h.button),
              props: { checked: model.digest },
              onToggle: ({ checked }) => Message.Toggled({ checked }),
            }),
          ),
    }),
});
