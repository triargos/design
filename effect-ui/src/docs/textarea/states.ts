import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Textarea } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ UpdatedNote: { note: Schema.String } });

const NOTE = 'The review moved to Thursday.';

/** Read-only, invalid, disabled. */
export default Html.component({
  name: 'TextareaStates',
  model: Schema.Struct({ note: Schema.String }),
  message: Message,
}).make({
  init: () => ({ note: '' }),
  update: { UpdatedNote: ($, { note }) => $.evolve({ note }) },
  view: (h, model) =>
    h.div.class('grid w-96 gap-2').children(
      Textarea(h, { props: { value: NOTE } }).attrs({ 'aria-label': 'Read-only', readonly: '' }),
      Textarea(h, {
        props: { value: model.note },
        onUpdate: ({ value }) => Message.UpdatedNote({ note: value }),
      }).attrs({ 'aria-label': 'Invalid', 'aria-invalid': 'true' }),
      Textarea(h, { props: { value: NOTE, disabled: true } }).attr('aria-label', 'Disabled'),
    ),
});
