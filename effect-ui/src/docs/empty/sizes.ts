import { CardContent, Empty, EmptyDescription, EmptyMedia, EmptyTitle } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** `sm` for a section inside a card. */
export default staticExample('EmptySizes', (h) =>
  h.div.class('grid w-full max-w-2xl gap-section sm:grid-cols-2').children(
    (['default', 'sm'] as const).map((size) =>
      CardContent(h)
        .key(size)
        .children(
          Empty(h, { size }).children(
            EmptyMedia(h),
            EmptyTitle(h).children('No invoices'),
            EmptyDescription(h).children('Invoices for this workspace show up here.'),
          ),
        ),
    ),
  ),
);
