import { IconTrash } from '@tabler/icons-react';
import { useState } from 'react';

import { Button } from '~/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { Input } from '~/components/ui/input';
import { Item, ItemActions, ItemContent, ItemListColumn, ItemListHeader, ItemMedia } from '~/components/ui/item';
import { SortableItemHandle, SortableItemList } from '~/components/ui/sortable';

const INITIAL = [
  { id: 'protestant', label: 'Protestant', key: 'protestant' },
  { id: 'catholic', label: 'Catholic', key: 'catholic' },
  { id: 'ethics', label: 'Ethics', key: 'ethics' },
  { id: 'none', label: 'No religious education', key: 'none' },
];

/**
 * Rows of fields under named columns: the list's `columns` give every row and the `ItemListHeader` the same tracks, so
 * each name sits on its fields' text. Narrow, the fields stack, and the names with them.
 */
export function SortableColumns() {
  const [values, setValues] = useState(INITIAL);
  return (
    <Card className='w-full max-w-xl'>
      <CardHeader>
        <CardTitle>Religious education</CardTitle>
      </CardHeader>
      <CardContent>
        <SortableItemList
          items={values}
          itemKey={(value) => value.id}
          onReorder={setValues}
          aria-label='Options'
          columns={{
            media: true,
            content: [
              { track: 'minmax(12rem, 1fr)', fields: true },
              { track: 'minmax(8rem, 10rem)', fields: true },
            ],
            actions: true,
          }}
          header={
            <ItemListHeader>
              <ItemListColumn>Label</ItemListColumn>
              <ItemListColumn>Key</ItemListColumn>
            </ItemListHeader>
          }>
          {(value, index) => (
            <Item>
              <ItemMedia>
                <SortableItemHandle aria-label={`Move ${value.label}`} />
              </ItemMedia>
              <ItemContent>
                <Input emphasis='ghost' defaultValue={value.label} aria-label={`Label ${index + 1}`} />
                <Input emphasis='ghost' defaultValue={value.key} aria-label={`Key ${index + 1}`} />
              </ItemContent>
              <ItemActions>
                <Button
                  emphasis='ghost'
                  size='icon-sm'
                  aria-label={`Delete ${value.label}`}
                  onClick={() => setValues((all) => all.filter((other) => other.id !== value.id))}>
                  <IconTrash />
                </Button>
              </ItemActions>
            </Item>
          )}
        </SortableItemList>
      </CardContent>
    </Card>
  );
}
