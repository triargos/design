import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';
import { Input as KitInput } from 'effect/ui/kit';

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  FieldGroup,
  Icon,
  IconAt,
  Input,
  Textarea,
} from '../../pavo/index.ts';

const Name = Schema.Literals(['first', 'last', 'email', 'bio']);

const Message = UiSchema.TaggedEnum({
  Updated: { name: Name, value: Schema.String },
  ClickedSave: {},
});

/**
 * A form is fields in a card; the footer shows while there are changes. The email's `@` sits in the field as an input
 * group does (InputGroup is not ported).
 */
export default Html.component({
  name: 'FieldInACard',
  model: Schema.Struct({
    first: Schema.String,
    last: Schema.String,
    email: Schema.String,
    bio: Schema.String,
    dirty: Schema.Boolean,
  }),
  message: Message,
}).make({
  init: () => ({ first: 'Maya', last: 'Chen', email: 'maya@example.com', bio: '', dirty: true }),
  update: {
    Updated: ($, { name, value }) => $.evolve({ [name]: () => value, dirty: () => true }),
    ClickedSave: ($) => $.evolve({ dirty: false }),
  },
  view: (h, model) => {
    const onUpdate =
      (name: typeof Name.Type) =>
      ({ value }: { readonly value: string }) =>
        Message.Updated({ name, value });
    return Card(h)
      .class('w-full max-w-xl')
      .children(
        CardHeader(h).children(
          CardTitle(h).children('Profile'),
          CardDescription(h).children('What other members of the workspace see.'),
        ),
        CardContent(h).children(
          FieldGroup(h).children(
            FieldGroup(h, { columns: 2 }).children(
              Field(h, {
                key: 'first',
                view: (field) =>
                  field.root(h.div).children(
                    field.label(h.label).children('First name'),
                    Input(h, {
                      element: field.control(h.input),
                      props: { value: model.first },
                      onUpdate: onUpdate('first'),
                    }),
                  ),
              }),
              Field(h, {
                key: 'last',
                view: (field) =>
                  field.root(h.div).children(
                    field.label(h.label).children('Last name'),
                    Input(h, {
                      element: field.control(h.input),
                      props: { value: model.last },
                      onUpdate: onUpdate('last'),
                    }),
                  ),
              }),
            ),
            Field(h, {
              key: 'email',
              props: { described: true },
              view: (field) =>
                field.root(h.div).children(
                  field.label(h.label).children('Email'),
                  // An input group: the surface around an addon and the input.
                  h.label
                    .class(
                      'field-surface field-surface-group flex h-control w-full min-w-0 cursor-text items-center text-control max-md:text-[1rem]',
                    )
                    .children(
                      h.span
                        .class('flex items-center pl-(--field-text-pad) text-muted-foreground [&>svg]:size-icon')
                        .children(Icon(h, IconAt)),
                      KitInput(h, {
                        element: field
                          .control(h.input)
                          .attrs({ 'data-slot': 'input-group-control', type: 'email' })
                          .class(
                            'h-full w-full min-w-0 flex-1 bg-transparent pr-(--field-text-pad) pl-icon-gap outline-none placeholder:text-faint-foreground',
                          ),
                        props: { value: model.email },
                        onUpdate: onUpdate('email'),
                      }),
                    ),
                  field.description(h.p).children('Task updates and invoices go to this address.'),
                ),
            }),
            Field(h, {
              key: 'bio',
              view: (field) =>
                field.root(h.div).children(
                  field.label(h.label).children('Bio'),
                  Textarea(h, {
                    element: field.control(h.textarea),
                    props: { value: model.bio },
                    onUpdate: onUpdate('bio'),
                  }).attrs({ placeholder: 'Optional', rows: '3' }),
                ),
            }),
          ),
        ),
        model.dirty &&
          CardFooter(h).children(Button(h, { intent: 'primary', onPress: Message.ClickedSave() }).children('Save')),
      );
  },
});
