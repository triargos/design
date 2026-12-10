import { Field, Switch } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** A setting the user can't change here: the `Field` is `disabled`, so its label dims with the switch. */
export default staticExample('SwitchDisabled', (h) =>
  Field(h, {
    key: 'locked',
    props: { orientation: 'horizontal', disabled: true },
    view: (field) =>
      field
        .root(h.div)
        .class('w-72')
        .children(
          field.label(h.label).children('Set by the workspace owner'),
          Switch(h, { element: field.control(h.button), props: { checked: true, disabled: true } }),
        ),
  }),
);
