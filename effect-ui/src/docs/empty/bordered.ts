import { Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** A dashed edge, for an empty area on the page itself, not in a card. */
export default staticExample('EmptyBordered', (h) =>
  Empty(h, { bordered: true })
    .class('w-full max-w-xl')
    .children(
      EmptyMedia(h),
      EmptyTitle(h).children('No projects yet'),
      EmptyDescription(h).children('Create a project to group tasks and documents.'),
    ),
);
