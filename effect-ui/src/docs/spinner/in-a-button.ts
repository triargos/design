import { PendingButton } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** In a button use `PendingButton` with `pending`, not a Spinner child: the label keeps the width. */
export default staticExample('SpinnerInAButton', (h) =>
  PendingButton(h, { key: 'save', props: { pending: true }, label: 'Save' }),
);
