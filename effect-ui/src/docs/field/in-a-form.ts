import { Schema } from 'effect';
import { UiSchema, Validation } from 'effect/ui';
import { Html } from 'effect/ui/html';
import { fieldValidationProps } from 'effect/ui/kit';

import { Button, Field, FieldGroup, Input } from '../../pavo/index.ts';

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Nothing shows until a submit is tried; after it, each edit validates again.
const Invite = Validation.make({
  email: { rules: [Validation.Rule.pattern(EMAIL, 'Enter a valid email address.')] },
});

const Message = UiSchema.TaggedEnum({
  UpdatedEmail: { email: Schema.String },
  SubmittedForm: {},
});

/** `Validation` holds the form; `fieldValidationProps` maps its field to the `Field`'s `invalid`. Submit to see the error. */
export default Html.component({
  name: 'FieldInAForm',
  model: Schema.Struct({ form: Invite.State }),
  message: Message,
}).make({
  init: () => ({ form: Invite.init({ email: 'maya@' }) }),
  update: {
    UpdatedEmail: ($, { email }) => $.evolve({ form: Invite.change('email', email) }),
    SubmittedForm: ($) => $.evolve({ form: Invite.submit }),
  },
  view: (h, model) => {
    const { email } = Invite.validate(model.form).fields;
    return h.form
      .attr('novalidate', '')
      .on('submit', Message.SubmittedForm())
      .class('w-80')
      .children(
        FieldGroup(h).children(
          Field(h, {
            props: { ...fieldValidationProps(email), described: true },
            view: (field) =>
              field.root(h.div).children(
                field.label(h.label).children('Email'),
                Input(h, {
                  element: field.control(h.input),
                  props: { value: email.value },
                  onUpdate: ({ value }) => Message.UpdatedEmail({ email: value }),
                }).attr('type', 'email'),
                field.description(h.p).children('We send the invitation to this address.'),
                email._tag === 'Invalid' && field.error(h.div)?.children(email.errors[0]),
              ),
          }),
          Button(h, { intent: 'primary', props: { type: 'submit' } })
            .class('self-start')
            .children('Invite'),
        ),
      );
  },
});
