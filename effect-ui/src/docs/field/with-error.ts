import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Field, Input } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ UpdatedName: { name: Schema.String } });

/** `invalid` on the field marks the control `aria-invalid` and shows the error, last; type a name to clear it. */
export default Html.component({
  name: 'FieldWithError',
  model: Schema.Struct({ name: Schema.String }),
  message: Message,
}).make({
  init: () => ({ name: '' }),
  update: { UpdatedName: ($, { name }) => $.evolve({ name }) },
  view: (h, model) =>
    Field(h, {
      props: { invalid: model.name.trim() === '', described: true, required: true },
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
            field.description(h.p).children('Members see it in the sidebar.'),
            field.error(h.div)?.children('Enter a project name.'),
          ),
    }),
});
