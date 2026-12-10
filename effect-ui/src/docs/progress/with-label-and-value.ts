import { Progress } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** The file's name as the label, the percentage after it. */
export default staticExample('ProgressWithLabelAndValue', (h) =>
  Progress(h, { props: { value: 35 }, label: 'invoice-march.pdf', showValue: true, element: h.div.class('w-80') }),
);
