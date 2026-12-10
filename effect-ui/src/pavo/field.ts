import { Schema } from 'effect';
import { Html } from 'effect/ui/html';
import { Field as KitField, FieldProps as KitFieldProps } from 'effect/ui/kit';

import { dataAttrs } from './data.ts';
import { Separator } from './separator.ts';

// `Field` is the kit's headless `Field` with Pavo's data attributes on its parts (styles: `field.css`): the kit
// generates the ids, points the label at the control and the control at the description and error, and writes
// `data-invalid`, `data-disabled`, `data-touched` and `data-focused` on every part. The other parts here are layout
// around it.

/** Several fields that answer one question (a checkbox or radio list), named by a `FieldLegend`. */
export const FieldSet = <M>(h: Html.H<M>) => h.fieldset.attrs(dataAttrs({ slot: 'field-set' }));

/** `label` (default): one question, set like a field's label. `legend`: a heading over a section of fields. */
export const FieldLegend = <M>(h: Html.H<M>, options: { readonly variant?: 'label' | 'legend' | undefined } = {}) =>
  h.legend.attrs(dataAttrs({ slot: 'field-legend', variant: options.variant ?? 'label' }));

/** Fields in a column: `gap: 'related'` sets them closer; `columns: 2` sets them in two from `md` up. */
export const FieldGroup = <M>(
  h: Html.H<M>,
  options: { readonly gap?: 'group' | 'related' | undefined; readonly columns?: 1 | 2 | undefined } = {},
) => h.div.attrs(dataAttrs({ slot: 'field-group', gap: options.gap ?? 'group', columns: options.columns ?? 1 }));

export const FieldProps = Schema.Struct({
  ...KitFieldProps.fields,
  orientation: Schema.optional(Schema.Literals(['vertical', 'horizontal'])),
  /** Marks the label with an asterisk. The control still takes `required` itself. */
  required: Schema.optional(Schema.Boolean),
});

/**
 * A label, a control, a description and an error. It keeps the kit's call shape (a headless component wrapping the
 * kit's, as effect/ui's kit guide does it), so its variant `orientation` and the `required` mark ride in `props` with
 * the kit's. Draw the parts in `view`, and the control with `field.control(...)` as another call's `element`:
 *
 * ```ts
 * Field(h, {
 *   key: 'name',
 *   props: { invalid: model.name === '', described: true, required: true },
 *   view: (field) =>
 *     field.root(h.div).children(
 *       field.label(h.label).children('Name'),
 *       Input(h, { element: field.control(h.input), props: { value: model.name }, onUpdate }),
 *       field.description(h.p).children('Shown on your profile.'),
 *       field.error(h.div)?.children('A name is required.'),
 *     ),
 * })
 * ```
 *
 * Classes chained on a part's element stay. `invalid` and `disabled` style the label and text; the control gets
 * `aria-invalid` and `disabled` from the field.
 */
export const Field = Html.component({
  name: 'Field',
  props: FieldProps,
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: ($) => $.model,
  parts: (p) => {
    const { orientation = 'vertical', required, ...props } = p.props;
    return p.child(KitField, {
      props,
      parts: (field) => ({
        ...field,
        root: p.part(field.root, (b) => b.attrs({ role: 'group', ...dataAttrs({ slot: 'field', orientation }) })),
        label: p.part(field.label, (b) => b.attrs(dataAttrs({ slot: 'field-label', required }))),
        description: p.part(field.description, (b) => b.attrs(dataAttrs({ slot: 'field-description' }))),
        error: p.part(field.error, (b) => b.attrs(dataAttrs({ slot: 'field-error' }))),
      }),
    });
  },
});

/** The label and description beside a checkbox, radio or switch. */
export const FieldContent = <M>(h: Html.H<M>) => h.div.attrs(dataAttrs({ slot: 'field-content' }));

/** A label for a control that is not an input: name it with `id` and the control's `aria-labelledby`. */
export const FieldTitle = <M>(h: Html.H<M>) => h.div.attrs(dataAttrs({ slot: 'field-label' }));

/** A divider between fields; with `label`, a labelled one ("or"). */
export const FieldSeparator = <M>(h: Html.H<M>, options: { readonly label?: string | undefined } = {}) =>
  h.div
    .attrs(dataAttrs({ slot: 'field-separator', content: options.label !== undefined }))
    .children(
      Separator(h),
      options.label !== undefined &&
        h.span.attrs(dataAttrs({ slot: 'field-separator-content' })).children(options.label),
    );
