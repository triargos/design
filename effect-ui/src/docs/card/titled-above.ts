import { Badge, Card, CardContent, CardHeader, CardTitle } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';
import { Item, ItemActions, ItemContent, ItemDescription, ItemList, ItemTitle } from './item.ts';

const PROJECTS = [
  { name: 'Website redesign', due: 'Due Friday', status: 'On track', intent: 'success' },
  { name: 'Mobile app', due: 'Due next week', status: 'At risk', intent: 'warning' },
] as const;

/** The title above the card, on the page, as a section heading: a `CardHeader` outside the `Card`. */
export default staticExample('CardTitledAbove', (h) =>
  h.section.class('w-full max-w-xl').children(
    CardHeader(h).children(CardTitle(h).children('Projects')),
    Card(h).children(
      CardContent(h).children(
        ItemList(h, {
          items: PROJECTS,
          itemKey: (project) => project.name,
          item: (project) =>
            Item(h).children(
              ItemContent(h).children(ItemTitle(h).children(project.name), ItemDescription(h).children(project.due)),
              ItemActions(h).children(Badge(h, { intent: project.intent }).children(project.status)),
            ),
        }),
      ),
    ),
  ),
);
