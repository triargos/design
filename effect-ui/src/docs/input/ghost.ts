import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Input } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ UpdatedValue: { index: Schema.Number, value: Schema.String } });

/** Values edited in place: each reads as text until hovered or focused. */
export default Html.component({
  name: 'InputGhost',
  model: Schema.Struct({ values: Schema.Array(Schema.String) }),
  message: Message,
}).make({
  init: () => ({ values: ['Vegetarian', 'Vegan', ''] }),
  update: {
    UpdatedValue: ($, { index, value }) =>
      $.evolve({ values: (values) => values.map((current, i) => (i === index ? value : current)) }),
  },
  view: (h, model) =>
    h.div.class('grid w-72 gap-1').children(
      model.values.map((value, index) =>
        Input(h, {
          emphasis: 'ghost',
          props: { value },
          onUpdate: ({ value }) => Message.UpdatedValue({ index, value }),
        }).attrs({
          'aria-label': `Value ${index + 1}`,
          placeholder: index === model.values.length - 1 ? 'Add a value' : undefined,
        }),
      ),
    ),
});
