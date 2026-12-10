import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Checkbox, Field, FieldGroup, FieldLegend, FieldSet } from '../../pavo/index.ts';

const EVENTS = ['Comments', 'Assigned tasks', 'Due dates'] as const;

const Message = UiSchema.TaggedEnum({ Toggled: { event: Schema.String, checked: Schema.Boolean } });

/** A `FieldSet` named by its `FieldLegend`: one field per checkbox. */
export default Html.component({
  name: 'CheckboxGroup',
  model: Schema.Struct({ events: Schema.Array(Schema.String) }),
  message: Message,
}).make({
  init: () => ({ events: ['Comments', 'Assigned tasks'] }),
  update: {
    Toggled: ($, { event, checked }) =>
      $.evolve({ events: (events) => (checked ? [...events, event] : events.filter((e) => e !== event)) }),
  },
  view: (h, model) =>
    FieldSet(h)
      .class('max-w-md')
      .children(
        FieldLegend(h).children('Notify me about'),
        FieldGroup(h, { gap: 'related' }).children(
          EVENTS.map((event) =>
            Field(h, {
              key: event,
              props: { orientation: 'horizontal' },
              view: (field) =>
                field
                  .root(h.div)
                  .children(
                    Checkbox(h, {
                      element: field.control(h.button),
                      props: { checked: model.events.includes(event) },
                      onToggle: ({ checked }) => Message.Toggled({ event, checked }),
                    }),
                    field.label(h.label.class('font-normal')).children(event),
                  ),
            }),
          ),
        ),
      ),
});
