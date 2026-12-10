import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Field, Input } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ UpdatedName: { name: Schema.String } });

/** Label, control, description, error, in that order. Label to control: related. */
export default Html.component({
  name: 'FieldDefault',
  model: Schema.Struct({ name: Schema.String }),
  message: Message,
}).make({
  init: () => ({ name: '' }),
  update: { UpdatedName: ($, { name }) => $.evolve({ name }) },
  view: (h, model) =>
    Field(h, {
      props: { required: true },
      view: (field) =>
        field
          .root(h.div)
          .class('w-80')
          .children(
            field.label(h.label).children('Project name'),
            Input(h, {
              element: field.control(h.input),
              props: { value: model.name },
              onUpdate: ({ value }) => Message.UpdatedName({ name: value }),
            }).attrs({ placeholder: 'Website redesign', required: '' }),
          ),
    }),
});
