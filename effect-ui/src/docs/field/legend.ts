import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Checkbox, Field, FieldGroup, FieldLegend, FieldSet, Input } from '../../pavo/index.ts';

const EVENTS = ['Comments', 'Assigned tasks', 'Due dates'] as const;

const Message = UiSchema.TaggedEnum({
  UpdatedEmail: { email: Schema.String },
  ToggledEvent: { event: Schema.Literals(EVENTS), checked: Schema.Boolean },
});

/** `FieldLegend` with `variant: 'legend'` heads a section of fields; the default `label` names one question. */
export default Html.component({
  name: 'FieldLegendVariants',
  model: Schema.Struct({ email: Schema.String, notify: Schema.Array(Schema.Literals(EVENTS)) }),
  message: Message,
}).make({
  init: () => ({ email: 'maya@acme.com', notify: ['Comments', 'Assigned tasks'] }),
  update: {
    UpdatedEmail: ($, { email }) => $.evolve({ email }),
    ToggledEvent: ($, { event, checked }) =>
      $.evolve({ notify: (notify) => (checked ? [...notify, event] : notify.filter((e) => e !== event)) }),
  },
  view: (h, model) =>
    FieldSet(h)
      .class('w-full max-w-md')
      .children(
        FieldLegend(h, { variant: 'legend' }).children('Notifications'),
        FieldGroup(h).children(
          Field(h, {
            key: 'email',
            view: (field) =>
              field.root(h.div).children(
                field.label(h.label).children('Email address'),
                Input(h, {
                  element: field.control(h.input),
                  props: { value: model.email },
                  onUpdate: ({ value }) => Message.UpdatedEmail({ email: value }),
                }).attr('type', 'email'),
              ),
          }),
          FieldSet(h).children(
            FieldLegend(h).children('Notify me about'),
            FieldGroup(h, { gap: 'related' }).children(
              EVENTS.map((event) =>
                Field(h, {
                  key: event,
                  props: { orientation: 'horizontal' },
                  view: (field) =>
                    field.root(h.div).children(
                      Checkbox(h, {
                        element: field.control(h.button),
                        props: { checked: model.notify.includes(event) },
                        onToggle: ({ checked }) => Message.ToggledEvent({ event, checked }),
                      }),
                      field.label(h.label).class('font-normal').children(event),
                    ),
                }),
              ),
            ),
          ),
        ),
      ),
});
