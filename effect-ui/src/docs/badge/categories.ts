import { Badge } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** Project types without a chosen color: each takes the next category in order, so neighbours differ. */
const PROJECT_TYPES = ['Client work', 'Internal', 'Research', 'Hiring', 'Events', 'Support', 'Finance', 'Training'];

export default staticExample('BadgeCategories', (h) =>
  h.div
    .class('flex flex-wrap items-center gap-2')
    .children(
      PROJECT_TYPES.map((type, index) =>
        Badge(h, { color: `var(--category-${(index % 8) + 1})` })
          .key(type)
          .children(type),
      ),
    ),
);
