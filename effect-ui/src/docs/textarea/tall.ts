import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Textarea } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ UpdatedBrief: { brief: Schema.String } });

/** `rows: 6` sets the height. */
export default Html.component({
  name: 'TextareaTall',
  model: Schema.Struct({ brief: Schema.String }),
  message: Message,
}).make({
  init: () => ({
    brief:
      'Goal: ship the new pricing page by the end of the quarter.\n\nScope: copy, layout and the checkout link.\n\nOut of scope: billing changes.',
  }),
  update: { UpdatedBrief: ($, { brief }) => $.evolve({ brief }) },
  view: (h, model) =>
    Textarea(h, {
      props: { value: model.brief },
      onUpdate: ({ value }) => Message.UpdatedBrief({ brief: value }),
    })
      .attrs({ rows: '6', 'aria-label': 'Project brief' })
      .class('w-96'),
});
