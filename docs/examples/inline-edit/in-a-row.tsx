import { useState } from 'react';

import { InlineEdit } from '~/components/ui/inline-edit';
import { Item, ItemContent, ItemDescription, ItemList } from '~/components/ui/item';

/** In an `ItemContent` it is a line of the row: the row keeps a text line's height. */
export function InlineEditInARow() {
  const [names, setNames] = useState(['Design review', 'Sprint planning']);
  return (
    <div className='w-full max-w-md'>
      <ItemList aria-label='Meetings'>
        {names.map((name, index) => (
          <Item key={index}>
            <ItemContent>
              <InlineEdit
                aria-label={`Meeting ${index + 1}`}
                value={name}
                onValueCommitted={(next) => setNames(names.map((current, at) => (at === index ? next : current)))}
              />
              <ItemDescription>Weekly, Monday</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </ItemList>
    </div>
  );
}
