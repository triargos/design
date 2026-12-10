import { Badge } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** Task labels with the colors the workspace picked in its settings: data, not an intent. */
const LABELS = [
  { name: 'Design', color: '#8b5cf6' },
  { name: 'Backend', color: '#0ea5e9' },
  { name: 'Marketing', color: '#f97316' },
  { name: 'Legal', color: '#64748b' },
] as const;

export default staticExample('BadgeDataColor', (h) =>
  h.div
    .class('flex flex-col gap-2')
    .children(
      (['subtle', 'solid', 'outline'] as const).map((emphasis) =>
        h.div
          .class('flex flex-wrap items-center gap-2')
          .key(emphasis)
          .children(LABELS.map((label) => Badge(h, { color: label.color, emphasis }).key(label.name).children(label.name))),
      ),
    ),
);
