import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Field, Input } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ UpdatedName: { name: Schema.String } });

/** `described: true`: the control points at the description, which sits tight under it. */
export default Html.component({
  name: 'FieldWithDescription',
  model: Schema.Struct({ name: Schema.String }),
  message: Message,
}).make({
  init: () => ({ name: 'Maya Chen' }),
  update: { UpdatedName: ($, { name }) => $.evolve({ name }) },
  view: (h, model) =>
    Field(h, {
      props: { described: true },
      view: (field) =>
        field
          .root(h.div)
          .class('w-80')
          .children(
            field.label(h.label).children('Display name'),
            Input(h, {
              element: field.control(h.input),
              props: { value: model.name },
              onUpdate: ({ value }) => Message.UpdatedName({ name: value }),
            }),
            field.description(h.p).children('Shown on your comments and tasks.'),
          ),
    }),
});
