import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Checkbox, Field } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ Toggled: { checked: Schema.Boolean } });

/** A horizontal `Field`: the label names the checkbox and a click on it toggles it. */
export default Html.component({
  name: 'CheckboxWithLabel',
  model: Schema.Struct({ archive: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ archive: false }),
  update: { Toggled: ($, { checked }) => $.evolve({ archive: checked }) },
  view: (h, model) =>
    Field(h, {
      props: { orientation: 'horizontal' },
      view: (field) =>
        field
          .root(h.div)
          .children(
            Checkbox(h, {
              element: field.control(h.button),
              props: { checked: model.archive },
              onToggle: ({ checked }) => Message.Toggled({ checked }),
            }),
            field.label(h.label).children('Archive completed tasks'),
          ),
    }),
});
