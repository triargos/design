import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Field, Input } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ UpdatedEmail: { email: Schema.String } });

/** `Field` names the input by its label and points it at the description. */
export default Html.component({
  name: 'InputWithLabel',
  model: Schema.Struct({ email: Schema.String }),
  message: Message,
}).make({
  init: () => ({ email: '' }),
  update: { UpdatedEmail: ($, { email }) => $.evolve({ email }) },
  view: (h, model) =>
    Field(h, {
      props: { described: true },
      view: (field) =>
        field
          .root(h.div)
          .class('w-80')
          .children(
            field.label(h.label).children('Email'),
            Input(h, {
              element: field.control(h.input),
              props: { value: model.email },
              onUpdate: ({ value }) => Message.UpdatedEmail({ email: value }),
            }).attrs({ type: 'email', placeholder: 'name@example.com' }),
            field.description(h.p).children('We send the invitation to this address.'),
          ),
    }),
});
