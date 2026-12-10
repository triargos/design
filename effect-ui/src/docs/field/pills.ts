import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Field, FieldTitle } from '../../pavo/index.ts';

const DUE = [
  { value: 'day', label: 'Today' },
  { value: 'week', label: 'This week' },
  { value: 'month', label: 'This month' },
] as const;

const Due = Schema.Literals(DUE.map(({ value }) => value));

const Message = UiSchema.TaggedEnum({ PickedDue: { due: Due } });

/**
 * Pills sit under their label; checkbox, radio and switch sit beside it. The field's `legend` names its `group`; each
 * pill is a tab stop, as `TabsRadioGroup` draws them (pill tabs are not ported).
 */
export default Html.component({
  name: 'FieldPills',
  model: Schema.Struct({ due: Due }),
  message: Message,
}).make({
  init: () => ({ due: 'week' as const }),
  update: { PickedDue: ($, { due }) => $.evolve({ due }) },
  view: (h, model) =>
    Field(h, {
      view: (field) =>
        field
          .root(h.div)
          .class('w-96')
          .children(
            field.legend(FieldTitle(h)).children('Due'),
            field
              .group(h.div)
              .attr('role', 'radiogroup')
              .class('relative isolate flex w-auto max-w-full flex-wrap items-center gap-icon-gap')
              .children(
                DUE.map(({ value, label }) =>
                  h.button
                    .key(value)
                    .attrs({ type: 'button', role: 'radio', 'aria-checked': model.due === value ? 'true' : 'false' })
                    .class(
                      'hit-area relative inline-flex h-control-sm shrink-0 items-center justify-center rounded-full px-[calc(var(--space-3)+2px)] text-control whitespace-nowrap select-none',
                      'transition-[color,background-color,scale] duration-feedback outline-none focus-visible:ring-3 focus-visible:ring-ring/24 active:scale-[0.96] motion-reduce:active:scale-100',
                      model.due === value
                        ? 'bg-primary-solid text-primary-solid-foreground'
                        : 'bg-neutral-subtle text-muted-foreground hover:bg-foreground/8 hover:text-foreground',
                    )
                    .on('click', Message.PickedDue({ due: value }))
                    .children(label),
                ),
              ),
          ),
    }),
});
