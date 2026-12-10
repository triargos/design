import { Field, Input } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** `type: 'file'`: the button is a chip seated in the field. */
export default staticExample('InputFile', (h) =>
  Field(h, {
    view: (field) =>
      field
        .root(h.div)
        .class('w-80')
        .children(
          field.label(h.label).children('Invoice'),
          Input(h, { element: field.control(h.input), props: { value: '' } }).attr('type', 'file'),
        ),
  }),
);
