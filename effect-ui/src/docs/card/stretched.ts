import type { Html } from 'effect/ui/html';

import { Card, CardContent, CardHeader, CardTitle } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';
import { ItemChevron, ItemContent, ItemDescription, ItemLink, ItemList, ItemTitle } from './item.ts';

const SHORT = ['Class 1', 'Class 6'];
const LONG = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const List = <M>(h: Html.H<M>, rows: ReadonlyArray<string>) =>
  ItemList(h, {
    items: rows,
    itemKey: (row) => row,
    item: (row) =>
      ItemLink(h, { href: '#stretched' }).children(
        ItemContent(h).children(ItemTitle(h).children(row), ItemDescription(h).children('Opened today')),
        ItemChevron(h),
      ),
  });

/** Cards in a grid row take the row's height; the content grows, the header keeps its own. No class on the card. */
export default staticExample('CardStretched', (h) =>
  h.div
    .class('grid w-full max-w-3xl gap-section md:grid-cols-2')
    .children(
      Card(h).children(
        CardHeader(h).children(CardTitle(h).children('Applications')),
        CardContent(h).children(List(h, SHORT)),
      ),
      Card(h).children(
        CardHeader(h).children(CardTitle(h).children('Absences')),
        CardContent(h).children(List(h, LONG)),
      ),
    ),
);
