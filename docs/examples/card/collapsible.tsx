import { IconCopy, IconPencil, IconPlus, IconTrash } from '@tabler/icons-react';
import { useState } from 'react';

import { Button } from '~/components/ui/button';
import { CardContent, CardFooter, CardHeader, CardTitle, CollapsibleCard } from '~/components/ui/card';
import { InlineEdit } from '~/components/ui/inline-edit';
import { Item, ItemActions, ItemContent, ItemMedia, ItemTitle } from '~/components/ui/item';
import { SortableItemHandle, SortableItemList } from '~/components/ui/sortable';

const LISTS = [
  { id: 'diet', name: 'Diet', values: ['Vegetarian', 'Vegan', 'Halal'] },
  { id: 'size', name: 'T-shirt size', values: ['S', 'M', 'L'] },
] as const;

/**
 * `CollapsibleCard`: a toggle before the title folds the content and footer away. The first card is controlled; the
 * second renames itself in place: an `InlineEdit` as its title, which also names the toggle.
 */
export function CardCollapsible() {
  const [open, setOpen] = useState(true);
  const [name, setName] = useState<string>(LISTS[1].name);
  return (
    <div className='flex w-full max-w-xl flex-col gap-section'>
      <CollapsibleCard open={open} onOpenChange={setOpen}>
        <CardHeader actions={<ListActions name={LISTS[0].name} />}>
          <CardTitle>{LISTS[0].name}</CardTitle>
        </CardHeader>
        <ListValues values={LISTS[0].values} />
      </CollapsibleCard>
      <CollapsibleCard>
        <CardHeader actions={<ListActions name={name} />}>
          <InlineEdit aria-label='Name' value={name} onValueCommitted={setName} icon={<IconPencil />} />
        </CardHeader>
        <ListValues values={LISTS[1].values} />
      </CollapsibleCard>
    </div>
  );
}

function ListActions({ name }: { name: string }) {
  return (
    <>
      <Button intent='neutral' emphasis='ghost' size='icon-sm' aria-label={`Duplicate ${name}`}>
        <IconCopy />
      </Button>
      <Button intent='neutral' emphasis='ghost' size='icon-sm' aria-label={`Delete ${name}`}>
        <IconTrash />
      </Button>
    </>
  );
}

function ListValues({ values }: { values: ReadonlyArray<string> }) {
  return (
    <>
      <CardContent>
        <SortableItemList items={values} itemKey={(value) => value} onReorder={() => {}}>
          {(value) => (
            <Item>
              <ItemMedia>
                <SortableItemHandle aria-label={`Move ${value}`} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{value}</ItemTitle>
              </ItemContent>
              <ItemActions>
                <Button intent='neutral' emphasis='ghost' size='icon-sm' aria-label={`Delete ${value}`}>
                  <IconTrash />
                </Button>
              </ItemActions>
            </Item>
          )}
        </SortableItemList>
      </CardContent>
      <CardFooter>
        <Button intent='neutral' emphasis='ghost' size='sm'>
          <IconPlus data-icon='inline-start' />
          Add value
        </Button>
      </CardFooter>
    </>
  );
}
