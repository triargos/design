import { Field, Input } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** `disabled` on the field mutes the label and disables the control. */
export default staticExample('FieldDisabled', (h) =>
  Field(h, {
    props: { disabled: true, described: true },
    view: (field) =>
      field
        .root(h.div)
        .class('w-80')
        .children(
          field.label(h.label).children('Workspace URL'),
          Input(h, { element: field.control(h.input), props: { value: 'acme.example.com' } }),
          field.description(h.p).children('Only owners can change it.'),
        ),
  }),
);
