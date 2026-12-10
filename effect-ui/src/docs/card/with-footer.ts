import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  Input,
} from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ UpdatedName: { name: Schema.String }, ClickedSave: {} });

/** `CardFooter` while the form is dirty; type to show it again. */
export default Html.component({
  name: 'CardWithFooter',
  model: Schema.Struct({ name: Schema.String, dirty: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ name: 'Jordan Lee', dirty: true }),
  update: {
    UpdatedName: ($, { name }) => $.evolve({ name, dirty: true }),
    ClickedSave: ($) => $.evolve({ dirty: false }),
  },
  view: (h, model) =>
    Card(h)
      .class('w-full max-w-xl')
      .children(
        CardHeader(h).children(
          CardTitle(h).children('Profile'),
          CardDescription(h).children('How your teammates see you.'),
        ),
        CardContent(h).children(
          Field(h, {
            key: 'name',
            props: {},
            view: (field) =>
              field.root(h.div).children(
                field.label(h.label).children('Name'),
                Input(h, {
                  element: field.control(h.input),
                  props: { value: model.name },
                  onUpdate: ({ value }) => Message.UpdatedName({ name: value }),
                }),
              ),
          }),
        ),
        model.dirty &&
          CardFooter(h).children(Button(h, { intent: 'primary', onPress: Message.ClickedSave() }).children('Save')),
      ),
});
