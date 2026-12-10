import { cva } from 'class-variance-authority';
import { Schema } from 'effect';
import { Html } from 'effect/ui/html';
import { Field as KitField, FieldProps as KitFieldProps } from 'effect/ui/kit';

import { cn } from './cn.ts';
import { Separator } from './separator.ts';

// `Field` is the kit's headless `Field` with Pavo's styles on its parts: it generates the ids, points the label at the
// control and the control at the description and error, and writes `data-invalid`, `data-disabled`, `data-touched` and
// `data-focused` on every part. The other parts here are layout around it.

type Classed = { readonly className?: string | undefined };

/** Several fields that answer one question (a checkbox or radio list), named by a `FieldLegend`. */
export const FieldSet = <M>(h: Html.H<M>, options: Classed = {}) =>
  h.fieldset
    .attr('data-slot', 'field-set')
    .class(cn('flex flex-col gap-section has-[>[data-slot=radio-group]]:gap-related', options.className));

/** `label` (default): one question, set like a `FieldLabel`. `legend`: a heading over a section of fields. */
export const FieldLegend = <M>(h: Html.H<M>, options: Classed & { readonly variant?: 'label' | 'legend' } = {}) =>
  h.legend
    .attrs({ 'data-slot': 'field-legend', 'data-variant': options.variant ?? 'label' })
    .class(
      cn(
        'data-[variant=label]:mb-related data-[variant=label]:text-label data-[variant=legend]:mb-section data-[variant=legend]:text-heading',
        options.className,
      ),
    );

const fieldGroupVariants = cva('group/field-group flex w-full flex-col', {
  variants: {
    gap: { group: 'gap-section', related: 'gap-related' },
    columns: { 1: '', 2: 'grid md:grid-cols-2' },
  },
  defaultVariants: { gap: 'group', columns: 1 },
});

export const FieldGroup = <M>(
  h: Html.H<M>,
  options: Classed & { readonly gap?: 'group' | 'related'; readonly columns?: 1 | 2 } = {},
) =>
  h.div
    .attr('data-slot', 'field-group')
    .class(cn(fieldGroupVariants({ gap: options.gap, columns: options.columns }), options.className));

const fieldVariants = cva('group/field flex w-full gap-section data-invalid:text-destructive', {
  variants: {
    orientation: {
      vertical: ['flex-col gap-related [&>*]:w-full [&>.sr-only]:w-auto'],
      horizontal: [
        'flex-row flex-wrap items-center',
        '[&>[data-slot=field-label]]:flex-auto [&>[data-slot=field-content]]:flex-[1_1_10rem]',
        '[&:has(>[role=checkbox],>[role=radio])]:gap-related',
        'has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-0.5',
        '[&>[data-slot=switch]]:self-center',
        '[&:not(:has(>[role=checkbox],>[role=radio],>[data-slot=textarea]))>[data-slot=field-content]]:self-center',
      ],
    },
  },
  defaultVariants: { orientation: 'vertical' },
});

const fieldLabelClassName = [
  'group/field-label peer/field-label flex w-fit items-center gap-related text-label select-none',
  'group-data-disabled/field:text-disabled-foreground peer-disabled:cursor-not-allowed peer-disabled:text-disabled-foreground',
  // `required`: an asterisk the screen reader skips (`/ ""`), as React's `aria-hidden` span.
  "data-required:after:-ml-[calc(var(--spacing-related)/2)] data-required:after:text-caption data-required:after:text-muted-foreground data-required:after:content-['*'_/_'']",
];

const fieldDescriptionClassName = [
  'text-body font-normal text-muted-foreground group-has-[[data-orientation=horizontal]]/field:text-balance',
  'last:mt-0 nth-last-2:-mt-[calc(var(--spacing-related)-var(--spacing-tight))]',
  '[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
];

export const FieldProps = Schema.Struct({
  ...KitFieldProps.fields,
  orientation: Schema.optional(Schema.Literals(['vertical', 'horizontal'])),
  /** Marks the label with an asterisk. The control still takes `required` itself. */
  required: Schema.optional(Schema.Boolean),
});

/**
 * A label, a control, a description and an error. Called as the kit's `Field`: `props` (the kit's, plus `orientation`
 * and `required`) and a `view` that draws the parts. Draw the control with `field.control(...)` as another kit call's
 * `element`:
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
 * `invalid` and `disabled` style the label and text; the control gets `aria-invalid` and `disabled` from the field.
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
        root: p.part(field.root, (b) =>
          b
            .attrs({ role: 'group', 'data-slot': 'field', 'data-orientation': orientation })
            // In a part, `class` is additive: the consumer's classes stay.
            .attr('class', cn(fieldVariants({ orientation }))),
        ),
        label: p.part(field.label, (b) =>
          b
            .attrs({ 'data-slot': 'field-label', 'data-required': required === true ? '' : undefined })
            .attr('class', Html.classNames(...fieldLabelClassName)),
        ),
        description: p.part(field.description, (b) =>
          b.attr('data-slot', 'field-description').attr('class', Html.classNames(...fieldDescriptionClassName)),
        ),
        error: p.part(field.error, (b) =>
          b.attr('data-slot', 'field-error').attr('class', 'text-body font-normal text-destructive'),
        ),
      }),
    });
  },
});

/** The label and description beside a checkbox, radio or switch. */
export const FieldContent = <M>(h: Html.H<M>, options: Classed = {}) =>
  h.div
    .attr('data-slot', 'field-content')
    .class(cn('group/field-content flex flex-1 flex-col gap-tight leading-snug', options.className));

/** A label for a control that is not an input: name it with `id` and the control's `aria-labelledby`. */
export const FieldTitle = <M>(h: Html.H<M>, options: Classed = {}) =>
  h.div.attr('data-slot', 'field-label').class(cn(fieldLabelClassName, options.className));

/** A divider between fields; with `label`, a labelled one ("or"). */
export const FieldSeparator = <M>(h: Html.H<M>, options: Classed & { readonly label?: string | undefined } = {}) =>
  h.div
    .attrs({ 'data-slot': 'field-separator', 'data-content': options.label === undefined ? 'false' : 'true' })
    .class(cn('relative -my-related h-5 text-body', options.className))
    .children(
      Separator(h).class('absolute inset-0 top-1/2'),
      options.label !== undefined &&
        h.span
          .attr('data-slot', 'field-separator-content')
          .class('relative mx-auto block w-fit bg-surface px-related text-muted-foreground')
          .children(options.label),
    );
