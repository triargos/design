import type { DocsPage } from '../docs.ts';
import columns from './columns.ts';
import columnsSource from './columns.ts?raw';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import disabled from './disabled.ts';
import disabledSource from './disabled.ts?raw';
import horizontal from './horizontal.ts';
import horizontalSource from './horizontal.ts?raw';
import inACard from './in-a-card.ts';
import inACardSource from './in-a-card.ts?raw';
import inAForm from './in-a-form.ts';
import inAFormSource from './in-a-form.ts?raw';
import legend from './legend.ts';
import legendSource from './legend.ts?raw';
import pills from './pills.ts';
import pillsSource from './pills.ts?raw';
import severalErrors from './several-errors.ts';
import severalErrorsSource from './several-errors.ts?raw';
import withDescription from './with-description.ts';
import withDescriptionSource from './with-description.ts?raw';
import withError from './with-error.ts';
import withErrorSource from './with-error.ts?raw';
import withTitle from './with-title.ts';
import withTitleSource from './with-title.ts?raw';

export default {
  examples: [
    { title: 'Default', description: 'Label to control: related.', component: defaultExample, source: defaultSource },
    {
      title: 'With description',
      description: 'Tight under the control.',
      component: withDescription,
      source: withDescriptionSource,
    },
    {
      title: 'With error',
      description: '`invalid` on the field marks the control `aria-invalid` and shows `field.error`, last.',
      component: withError,
      source: withErrorSource,
    },
    {
      title: 'Several errors',
      description: '`field.error` lists them.',
      component: severalErrors,
      source: severalErrorsSource,
    },
    {
      title: 'With title',
      description:
        'A control that is not an input is named by `FieldTitle` through aria-labelledby: `field.legend` names `field.group`.',
      component: withTitle,
      source: withTitleSource,
    },
    {
      title: 'Pills',
      description: 'Pills sit under their label: a radio group of pills.',
      component: pills,
      source: pillsSource,
    },
    {
      title: 'Columns',
      description: '`FieldGroup(h, { columns: 2 })` for short peers.',
      component: columns,
      source: columnsSource,
    },
    {
      title: 'Horizontal',
      description:
        "Settings: `orientation: 'horizontal'` puts the label and description beside the control. Beside an input or a select they center on it; beside a checkbox or radio they start on its line.",
      component: horizontal,
      source: horizontalSource,
    },
    {
      title: 'Legend',
      description:
        "`FieldSet · FieldLegend`: `variant: 'legend'` heads a section of fields; the default `label` names one question.",
      component: legend,
      source: legendSource,
    },
    {
      title: 'In a card',
      description: 'A form is fields in a card; the footer shows while there are changes.',
      bare: true,
      component: inACard,
      source: inACardSource,
    },
    {
      title: 'In a form',
      description:
        'With `Validation`, `fieldValidationProps` gives the `Field` its `invalid`. Submit to see the error.',
      component: inAForm,
      source: inAFormSource,
    },
    {
      title: 'Disabled',
      description: '`disabled` on the field mutes the label and disables the control.',
      component: disabled,
      source: disabledSource,
    },
  ],
} satisfies DocsPage;
