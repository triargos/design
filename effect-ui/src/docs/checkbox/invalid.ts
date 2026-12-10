import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Checkbox, Field, FieldContent } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ Toggled: { checked: Schema.Boolean } });

/** An invalid field: the rim, the label and the error turn destructive until the terms are accepted. */
export default Html.component({
  name: 'CheckboxInvalid',
  model: Schema.Struct({ terms: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ terms: false }),
  update: { Toggled: ($, { checked }) => $.evolve({ terms: checked }) },
  view: (h, model) =>
    Field(h, {
      props: { orientation: 'horizontal', invalid: !model.terms },
      view: (field) =>
        field
          .root(h.div.class('max-w-md'))
          .children(
            Checkbox(h, {
              element: field.control(h.button),
              props: { checked: model.terms },
              onToggle: ({ checked }) => Message.Toggled({ checked }),
            }),
            FieldContent(h).children(
              field.label(h.label).children('I accept the terms of service'),
              field.error(h.div)?.children('Accept the terms to create the workspace.'),
            ),
          ),
    }),
});
