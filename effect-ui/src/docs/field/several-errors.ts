import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Field, Input } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ UpdatedPassword: { password: Schema.String } });

const RULES: ReadonlyArray<readonly [(password: string) => boolean, string]> = [
  [(password) => password.length >= 12, 'Use at least 12 characters.'],
  [(password) => /\d/.test(password), 'Add a number.'],
];

/** One error reads as text; several as a list. */
export default Html.component({
  name: 'FieldSeveralErrors',
  model: Schema.Struct({ password: Schema.String }),
  message: Message,
}).make({
  init: () => ({ password: 'abc' }),
  update: { UpdatedPassword: ($, { password }) => $.evolve({ password }) },
  view: (h, model) => {
    const errors = RULES.filter(([passes]) => !passes(model.password)).map(([, message]) => message);
    return Field(h, {
      props: { invalid: errors.length > 0 },
      view: (field) =>
        field
          .root(h.div)
          .class('w-80')
          .children(
            field.label(h.label).children('Password'),
            Input(h, {
              element: field.control(h.input),
              props: { value: model.password },
              onUpdate: ({ value }) => Message.UpdatedPassword({ password: value }),
            }).attr('type', 'password'),
            field
              .error(h.div)
              ?.children(
                errors.length === 1
                  ? errors[0]
                  : h.ul
                      .class('ml-section flex list-disc flex-col gap-tight')
                      .children(errors.map((error) => h.li.key(error).children(error))),
              ),
          ),
    });
  },
});
