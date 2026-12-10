import { StatusDot } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

const STATES = [
  { intent: 'neutral', label: 'Draft' },
  { intent: 'primary', label: 'Selected' },
  { intent: 'info', label: 'In review' },
  { intent: 'success', label: 'Done' },
  { intent: 'warning', label: 'Blocked' },
  { intent: 'destructive', label: 'Overdue' },
] as const;

/** One dot per intent, each beside the label that names it. */
export default staticExample('StatusDotVariants', (h) =>
  h.div
    .class('flex flex-wrap items-center gap-4 text-body')
    .children(
      STATES.map(({ intent, label }) =>
        h.span.key(intent).class('flex items-center gap-1.5').children(StatusDot(h, { intent }), label),
      ),
    ),
);
