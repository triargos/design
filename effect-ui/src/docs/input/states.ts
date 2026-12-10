import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Input } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ UpdatedEmail: { email: Schema.String } });

/** Read-only keeps the text selectable and never rings; invalid turns the edge; disabled drops the lift. */
export default Html.component({
  name: 'InputStates',
  model: Schema.Struct({ email: Schema.String }),
  message: Message,
}).make({
  init: () => ({ email: 'maya@' }),
  update: { UpdatedEmail: ($, { email }) => $.evolve({ email }) },
  view: (h, model) =>
    h.div.class('grid w-72 gap-2').children(
      Input(h, { props: { value: 'Maya Chen' } }).attrs({ 'aria-label': 'Read-only', readonly: '' }),
      Input(h, {
        props: { value: model.email },
        onUpdate: ({ value }) => Message.UpdatedEmail({ email: value }),
      }).attrs({ 'aria-label': 'Invalid', 'aria-invalid': 'true' }),
      Input(h, { props: { value: 'Maya Chen', disabled: true } }).attr('aria-label', 'Disabled'),
    ),
});
