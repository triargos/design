import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Textarea } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ UpdatedComment: { comment: Schema.String } });

/** At least 60px; grows with `rows`. */
export default Html.component({
  name: 'TextareaDefault',
  model: Schema.Struct({ comment: Schema.String }),
  message: Message,
}).make({
  init: () => ({ comment: '' }),
  update: { UpdatedComment: ($, { comment }) => $.evolve({ comment }) },
  view: (h, model) =>
    Textarea(h, {
      props: { value: model.comment },
      onUpdate: ({ value }) => Message.UpdatedComment({ comment: value }),
    })
      .attrs({ placeholder: 'Add a comment', 'aria-label': 'Comment' })
      .class('w-96'),
});
