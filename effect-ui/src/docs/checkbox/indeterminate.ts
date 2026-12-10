import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';
import { CheckboxGroup } from 'effect/ui/kit';

import { Checkbox, Field, FieldGroup } from '../../pavo/index.ts';

const TASKS = ['Write the brief', 'Review the design', 'Book the launch'];

const Message = UiSchema.TaggedEnum({ Updated: { value: Schema.Array(Schema.String) } });

/**
 * A parent that stands for a partial selection: inside the kit's `CheckboxGroup`, `parent: true` ticks while every
 * task is ticked and goes indeterminate while some are.
 */
export default Html.component({
  name: 'CheckboxIndeterminate',
  model: Schema.Struct({ selected: Schema.Array(Schema.String) }),
  message: Message,
}).make({
  init: () => ({ selected: [TASKS[0]!] }),
  update: { Updated: ($, { value }) => $.evolve({ selected: value }) },
  view: (h, model) =>
    CheckboxGroup(h, {
      props: { value: model.selected, allValues: TASKS },
      onEmit: { Updated: ({ value }) => Message.Updated({ value }) },
      view: (group) =>
        group.root(FieldGroup(h, { gap: 'related' }).class('w-64')).children(
          Field(h, {
            key: 'all',
            props: { orientation: 'horizontal' },
            view: (field) =>
              field
                .root(h.div)
                .children(
                  Checkbox(h, { element: field.control(h.button), props: { parent: true } }),
                  field.label(h.label).children('All tasks'),
                ),
          }),
          h.div.class('pl-6').children(
            FieldGroup(h, { gap: 'related' }).children(
              TASKS.map((task) =>
                Field(h, {
                  key: task,
                  props: { orientation: 'horizontal' },
                  view: (field) =>
                    field
                      .root(h.div)
                      .children(
                        Checkbox(h, { element: field.control(h.button), props: { value: task } }),
                        field.label(h.label.class('font-normal')).children(task),
                      ),
                }),
              ),
            ),
          ),
        ),
    }),
});
