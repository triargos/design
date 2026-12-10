import { Checkbox, Field } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** A disabled field disables its checkbox; `disabled: field.disabled` dims the indicator too. */
export default staticExample('CheckboxDisabled', (h) =>
  Field(h, {
    props: { orientation: 'horizontal', disabled: true },
    view: (field) =>
      field
        .root(h.div)
        .children(
          Checkbox(h, { element: field.control(h.button), props: { checked: true, disabled: field.disabled } }),
          field.label(h.label).children('Set by the workspace owner'),
        ),
  }),
);
