import { cva } from 'class-variance-authority';
import type { Html } from 'effect/ui/html';

import { cn } from './cn.ts';
import { Separator } from './separator.ts';

// Layout parts only: they style a label, a control, a description and an error. Ids are the caller's (`id` on the
// control, `for` on the `FieldLabel`, `aria-describedby`). For generated ids and focus/touched state, wrap the parts in
// the kit's headless `Field` and draw them on its `field.label(...)`, `field.control(...)`, `field.error(...)`.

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

const fieldVariants = cva('group/field flex w-full gap-section data-[invalid=true]:text-destructive', {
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

/**
 * A label, a control, a description and an error, in that order. `invalid` and `disabled` style the label and text;
 * the control takes its own `aria-invalid` and `disabled`.
 */
export const Field = <M>(
  h: Html.H<M>,
  options: Classed & {
    readonly orientation?: 'vertical' | 'horizontal' | undefined;
    readonly invalid?: boolean | undefined;
    readonly disabled?: boolean | undefined;
  } = {},
) => {
  const orientation = options.orientation ?? 'vertical';
  return h.div
    .attrs({
      role: 'group',
      'data-slot': 'field',
      'data-orientation': orientation,
      'data-invalid': options.invalid === true ? 'true' : undefined,
      'data-disabled': options.disabled === true ? 'true' : undefined,
    })
    .class(cn(fieldVariants({ orientation }), options.className));
};

/** The label and description beside a checkbox, radio or switch. */
export const FieldContent = <M>(h: Html.H<M>, options: Classed = {}) =>
  h.div
    .attr('data-slot', 'field-content')
    .class(cn('group/field-content flex flex-1 flex-col gap-tight leading-snug', options.className));

const fieldLabelClassName = [
  'group/field-label peer/field-label flex w-fit items-center gap-related text-label select-none',
  'group-data-[disabled=true]/field:text-disabled-foreground peer-disabled:cursor-not-allowed peer-disabled:text-disabled-foreground',
];

/**
 * `for` names the control by its id. `required` adds an asterisk after the children; the control still takes
 * `required` itself. The text goes in `children` so the asterisk can follow it.
 */
export const FieldLabel = <M>(
  h: Html.H<M>,
  options: Classed & {
    readonly for?: string | undefined;
    readonly required?: boolean | undefined;
    readonly text: string;
  },
) =>
  h.label
    .attrs({ 'data-slot': 'field-label', for: options.for })
    .class(cn(fieldLabelClassName, options.className))
    .children(
      options.text,
      options.required === true &&
        h.span
          .attr('aria-hidden', 'true')
          .class('-ml-[calc(var(--spacing-related)/2)] text-caption text-muted-foreground')
          .children('*'),
    );

/** A `FieldLabel` for a control that is not an input: name it with `id` and the control's `aria-labelledby`. */
export const FieldTitle = <M>(h: Html.H<M>, options: Classed = {}) =>
  h.div.attr('data-slot', 'field-label').class(cn(fieldLabelClassName, options.className));

export const FieldDescription = <M>(h: Html.H<M>, options: Classed = {}) =>
  h.p
    .attr('data-slot', 'field-description')
    .class(
      cn(
        'text-body font-normal text-muted-foreground group-has-[[data-orientation=horizontal]]/field:text-balance',
        'last:mt-0 nth-last-2:-mt-[calc(var(--spacing-related)-var(--spacing-tight))]',
        '[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
        options.className,
      ),
    );

/** A divider between fields; with `label`, a labelled one ("or"). */
export const FieldSeparator = <M>(h: Html.H<M>, options: Classed & { readonly label?: string | undefined } = {}) =>
  h.div
    .attrs({ 'data-slot': 'field-separator', 'data-content': options.label === undefined ? 'false' : 'true' })
    .class(cn('relative -my-related h-5 text-body', options.className))
    .children(
      Separator(h, { className: 'absolute inset-0 top-1/2' }),
      options.label !== undefined &&
        h.span
          .attr('data-slot', 'field-separator-content')
          .class('relative mx-auto block w-fit bg-surface px-related text-muted-foreground')
          .children(options.label),
    );

/**
 * The field's error messages, deduped; several render as a list. `null` without one, so it can stay in the view:
 * `FieldError(h, { errors: model.errors })`.
 */
export const FieldError = <M>(
  h: Html.H<M>,
  options: Classed & { readonly errors: ReadonlyArray<string | null | undefined> },
) => {
  const messages = [...new Set(options.errors.filter((message): message is string => !!message))];
  if (messages.length === 0) return null;
  return h.div
    .attrs({ role: 'alert', 'data-slot': 'field-error' })
    .class(cn('text-body font-normal text-destructive', options.className))
    .children(
      messages.length === 1
        ? messages[0]
        : h.ul
            .class('ml-section flex list-disc flex-col gap-tight')
            .children(messages.map((message) => h.li.key(message).children(message))),
    );
};
