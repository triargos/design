import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Checkbox, Field, FieldContent } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ Toggled: { checked: Schema.Boolean } });

/** The label and a description beside the checkbox, in a `FieldContent`. */
export default Html.component({
  name: 'CheckboxWithDescription',
  model: Schema.Struct({ guests: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ guests: true }),
  update: { Toggled: ($, { checked }) => $.evolve({ guests: checked }) },
  view: (h, model) =>
    Field(h, {
      props: { orientation: 'horizontal', described: true },
      view: (field) =>
        field
          .root(h.div.class('max-w-md'))
          .children(
            Checkbox(h, {
              element: field.control(h.button),
              props: { checked: model.guests },
              onToggle: ({ checked }) => Message.Toggled({ checked }),
            }),
            FieldContent(h).children(
              field.label(h.label).children('Allow guests'),
              field.description(h.p).children('People outside the workspace can view shared documents.'),
            ),
          ),
    }),
});
