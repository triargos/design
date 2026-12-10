import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';
import { RadioGroup } from 'effect/ui/kit';

import { Field, FieldTitle } from '../../pavo/index.ts';

/** Tailwind 500s, as the React kit's `ColorPicker` presets. */
const PRESETS = [
  { value: '#6b7280', label: 'Gray' },
  { value: '#ef4444', label: 'Red' },
  { value: '#f97316', label: 'Orange' },
  { value: '#f59e0b', label: 'Amber' },
  { value: '#eab308', label: 'Yellow' },
  { value: '#22c55e', label: 'Green' },
  { value: '#14b8a6', label: 'Teal' },
  { value: '#06b6d4', label: 'Cyan' },
  { value: '#3b82f6', label: 'Blue' },
  { value: '#6366f1', label: 'Indigo' },
  { value: '#8b5cf6', label: 'Violet' },
  { value: '#ec4899', label: 'Pink' },
] as const;

const items = PRESETS.map(({ value }) => ({ value }));

const CUSTOM_GRADIENT = 'conic-gradient(#ef4444, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)';

// A swatch: the fill shrinks inside a ring of its own color when checked, and a little on hover and press.
const SWATCH = [
  'group/swatch hit-area relative flex size-control-sm shrink-0 items-center justify-center rounded-full outline-none',
  'inset-ring-2 inset-ring-transparent transition-shadow duration-feedback data-checked:inset-ring-(--swatch) focus-visible:ring-3 focus-visible:ring-ring/24',
];
const FILL =
  'size-full rounded-full inset-ring inset-ring-black/10 transition-[scale] duration-indicator ease-spring-bounce group-not-data-checked/swatch:group-hover/swatch:scale-92 group-not-data-checked/swatch:group-active/swatch:scale-84 group-data-checked/swatch:scale-[0.625] group-data-checked/swatch:group-active/swatch:scale-[0.58] motion-reduce:transition-none dark:inset-ring-white/12';

const Message = UiSchema.TaggedEnum({ PickedColor: { color: Schema.String } });

/**
 * A control that is not an input (a color picker, a button group) is named by `FieldTitle`: the field's `legend`
 * names its `group`. The swatches are the kit's `RadioGroup`; the custom color's popover is not ported.
 */
export default Html.component({
  name: 'FieldWithTitle',
  model: Schema.Struct({ color: Schema.String }),
  message: Message,
}).make({
  init: () => ({ color: '#64c989' }),
  update: { PickedColor: ($, { color }) => $.evolve({ color }) },
  view: (h, model) => {
    const preset = PRESETS.find(({ value }) => value === model.color)?.value ?? null;
    return Field(h, {
      props: { described: true },
      view: (field) =>
        field
          .root(h.div)
          .class('w-80')
          .children(
            field.legend(FieldTitle(h)).children('Color'),
            RadioGroup(h, {
              props: { value: preset, items },
              onEmit: { Picked: ({ value }) => Message.PickedColor({ color: value }) },
              view: (radioGroup) =>
                radioGroup
                  .root(field.group(h.div))
                  .class(
                    'flex flex-wrap gap-related pointer-coarse:gap-[calc(var(--spacing-related)+var(--spacing-tight))]',
                  )
                  .children(
                    PRESETS.map(({ value, label }) =>
                      radioGroup
                        .radio({ element: field.member(h.button), value })
                        .attrs({ 'aria-label': label, title: label })
                        .class(...SWATCH)
                        .style({ '--swatch': value })
                        .children(
                          h.span.attr('aria-hidden', 'true').class(FILL).style({ background: 'var(--swatch)' }),
                        ),
                    ),
                    h.button
                      .key('custom')
                      .attrs({
                        type: 'button',
                        'data-checked': preset === null ? '' : undefined,
                        'aria-label': preset === null ? `Custom color: ${model.color}` : 'Custom color',
                        title: 'Custom color',
                      })
                      .class(...SWATCH)
                      .style({ '--swatch': preset === null ? model.color : 'var(--foreground)' })
                      .children(
                        h.span
                          .attr('aria-hidden', 'true')
                          .class(FILL)
                          .style({ background: preset === null ? 'var(--swatch)' : CUSTOM_GRADIENT }),
                      ),
                  ),
            }),
            field.description(h.p).children('Shown as a dot next to the project name.'),
          ),
    });
  },
});
