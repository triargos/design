import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Input } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ UpdatedName: { name: Schema.String } });

/** 36px, text-control; 16px below md, so iOS does not zoom. */
export default Html.component({
  name: 'InputDefault',
  model: Schema.Struct({ name: Schema.String }),
  message: Message,
}).make({
  init: () => ({ name: '' }),
  update: { UpdatedName: ($, { name }) => $.evolve({ name }) },
  view: (h, model) =>
    Input(h, {
      props: { value: model.name },
      onUpdate: ({ value }) => Message.UpdatedName({ name: value }),
      className: 'w-72',
    }).attrs({ placeholder: 'Maya Chen', 'aria-label': 'Name' }),
});
