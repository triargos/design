import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Field, FieldGroup, Input } from '../../pavo/index.ts';

const Name = Schema.Literals(['first', 'last']);

const Message = UiSchema.TaggedEnum({ UpdatedName: { part: Name, value: Schema.String } });

const NAMES = [
  { part: 'first', label: 'First name' },
  { part: 'last', label: 'Last name' },
] as const;

/** Two columns for short peers. */
export default Html.component({
  name: 'FieldColumns',
  model: Schema.Struct({ first: Schema.String, last: Schema.String }),
  message: Message,
}).make({
  init: () => ({ first: 'Maya', last: 'Chen' }),
  update: { UpdatedName: ($, { part, value }) => $.evolve({ [part]: () => value }) },
  view: (h, model) =>
    FieldGroup(h, { columns: 2 })
      .class('w-full max-w-md')
      .children(
        NAMES.map(({ part, label }) =>
          Field(h, {
            key: part,
            view: (field) =>
              field.root(h.div).children(
                field.label(h.label).children(label),
                Input(h, {
                  element: field.control(h.input),
                  props: { value: model[part] },
                  onUpdate: ({ value }) => Message.UpdatedName({ part, value }),
                }),
              ),
          }),
        ),
      ),
});
