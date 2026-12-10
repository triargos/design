import { Card, CardContent, CardHeader, CardTitle } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';
import { Item, ItemContent, ItemDescription, ItemList, ItemTitle } from './item.ts';

const ISSUES = [
  { title: 'Birth date missing', description: 'Child 1' },
  { title: 'Address does not match', description: 'Custodian 2' },
] as const;

/** `intent` colors the title; `emphasis: 'subtle'` tints the shell in it too. */
export default staticExample('CardEmphasis', (h) =>
  h.div.class('grid w-full max-w-3xl gap-section md:grid-cols-2').children(
    Card(h, { intent: 'destructive', emphasis: 'subtle' }).children(
      CardHeader(h).children(CardTitle(h).children('2 issues')),
      CardContent(h).children(
        ItemList(h, {
          items: ISSUES,
          itemKey: (issue) => issue.title,
          item: (issue) =>
            Item(h).children(
              ItemContent(h).children(
                ItemTitle(h).children(issue.title),
                ItemDescription(h).children(issue.description),
              ),
            ),
        }),
      ),
    ),
    Card(h, { intent: 'warning', emphasis: 'subtle' }).children(
      CardHeader(h).children(CardTitle(h).children('Mapping incomplete')),
      CardContent(h).children(
        h.p.class('p-container text-body text-muted-foreground').children('Two fields have no target yet.'),
      ),
    ),
  ),
);
