import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Field, Switch } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ Toggled: { checked: Schema.Boolean } });

/** A horizontal `Field`: the label names the switch, which sits at the end. */
export default Html.component({
  name: 'SwitchWithLabel',
  model: Schema.Struct({ reminders: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ reminders: false }),
  update: {
    Toggled: ($, { checked }) => $.evolve({ reminders: () => checked }),
  },
  view: (h, model) =>
    Field(h, {
      key: 'reminders',
      props: { orientation: 'horizontal' },
      view: (field) =>
        field
          .root(h.div)
          .class('w-72')
          .children(
            field.label(h.label).children('Due date reminders'),
            Switch(h, {
              element: field.control(h.button),
              props: { checked: model.reminders },
              onToggle: ({ checked }) => Message.Toggled({ checked }),
            }),
          ),
    }),
});
