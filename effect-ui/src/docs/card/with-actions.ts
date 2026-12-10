import { Button, Card, CardContent, CardHeader, CardTitle, Icon, IconDots, IconPlus } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';
import { IconUsers } from './icons.ts';
import { Item, ItemActions, ItemContent, ItemDescription, ItemList, ItemMedia, ItemTitle } from './item.ts';

const MEMBERS = [
  { name: 'Jordan Lee', role: 'Admin · Design' },
  { name: 'Sam Rivera', role: 'Engineering' },
  { name: 'Priya Patel', role: 'Design' },
];

/**
 * Header actions are raised sm / icon-sm buttons; an action and its overflow menu join in a button group (inner
 * corners square, no press scale). Row actions inside the list stay ghost. Both end on one column.
 */
export default staticExample('CardWithActions', (h) =>
  Card(h)
    .class('w-full max-w-xl')
    .children(
      CardHeader(h, {
        actions: [
          h.div
            .attrs({ role: 'group', 'data-slot': 'button-group' })
            .class('flex w-fit items-stretch')
            .children(
              Button(h, { size: 'sm', static: true })
                .class('rounded-r-none')
                .children(Icon(h, IconPlus, { inline: 'inline-start' }), 'Invite'),
              Button(h, { size: 'icon-sm', static: true })
                .class('rounded-l-none border-l-0')
                .attrs({ 'aria-label': 'More' })
                .children(Icon(h, IconDots)),
            ),
        ],
      }).children(CardTitle(h).children('Members')),
      CardContent(h).children(
        ItemList(h, {
          items: MEMBERS,
          itemKey: (member) => member.name,
          item: (member) =>
            Item(h).children(
              ItemMedia(h, { variant: 'icon' }).children(Icon(h, IconUsers)),
              ItemContent(h).children(ItemTitle(h).children(member.name), ItemDescription(h).children(member.role)),
              ItemActions(h).children(
                Button(h, { emphasis: 'ghost', size: 'icon-sm' })
                  .attrs({ 'aria-label': `Actions for ${member.name}` })
                  .children(Icon(h, IconDots)),
              ),
            ),
        }),
      ),
    ),
);
