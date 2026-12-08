import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemList,
  ItemListColumn,
  ItemListHeader,
  ItemTitle,
} from '~/components/ui/item';

const MEMBERS = [
  { name: 'Jordan Lee', role: 'Owner', email: 'jordan@acme.com' },
  { name: 'Sam Rivera', role: 'Editor', email: 'sam@acme.com' },
  { name: 'Alex Kim', role: 'Viewer', email: 'alex@acme.com' },
];

/**
 * Rows in named columns: `columns` gives every row and the `ItemListHeader` the same tracks, each child of an
 * `ItemContent` a column. Narrow, the columns stack, and the names with them.
 */
export function ItemColumns() {
  return (
    <Card className='w-full max-w-xl'>
      <CardHeader>
        <CardTitle>Members</CardTitle>
      </CardHeader>
      <CardContent>
        <ItemList
          aria-label='Members'
          columns={{ content: [{ track: 'minmax(10rem, 1fr)' }, { track: 'minmax(6rem, 8rem)' }] }}
          header={
            <ItemListHeader>
              <ItemListColumn>Name</ItemListColumn>
              <ItemListColumn>Role</ItemListColumn>
            </ItemListHeader>
          }>
          {MEMBERS.map((member) => (
            <Item key={member.email}>
              <ItemContent>
                <div className='flex min-w-0 flex-col gap-tight'>
                  <ItemTitle>{member.name}</ItemTitle>
                  <ItemDescription>{member.email}</ItemDescription>
                </div>
                <span className='text-body text-muted-foreground'>{member.role}</span>
              </ItemContent>
            </Item>
          ))}
        </ItemList>
      </CardContent>
    </Card>
  );
}
