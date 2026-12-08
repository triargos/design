import { IconCopy, IconPencil, IconPlus, IconShare, IconTrash } from '@tabler/icons-react';
import { useState } from 'react';

import { Button } from '~/components/ui/button';
import { CardContent, CardFooter, CardHeader, CollapsibleCard } from '~/components/ui/card';
import { InlineEdit } from '~/components/ui/inline-edit';
import { Input } from '~/components/ui/input';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemListColumn,
  type ItemListColumns,
  ItemListHeader,
  ItemMedia,
} from '~/components/ui/item';
import { SortableItemHandle, SortableItemList } from '~/components/ui/sortable';
import { Toggle } from '~/components/ui/toggle';
import { Tooltip, TooltipContent, TooltipTrigger } from '~/components/ui/tooltip';

type Value = { readonly id: string; readonly label: string; readonly key: string };
type Template = {
  readonly id: string;
  readonly name: string;
  readonly shared: boolean;
  readonly values: ReadonlyArray<Value>;
};

const TEMPLATES: ReadonlyArray<Template> = [
  {
    id: 'ernaehrung',
    name: 'Ernährung',
    shared: true,
    values: [
      { id: 'v1', label: 'Vegetarisch', key: 'vegetarisch' },
      { id: 'v2', label: 'Vegan', key: 'vegan' },
      { id: 'v3', label: 'Halal', key: 'halal' },
      { id: 'v4', label: 'Keine Einschränkung', key: 'keine' },
    ],
  },
  {
    id: 'groesse',
    name: 'T-Shirt-Größe',
    shared: false,
    values: [
      { id: 's', label: 'S', key: 's' },
      { id: 'm', label: 'M', key: 'm' },
      { id: 'l', label: 'L', key: 'l' },
    ],
  },
];

const valueColumns: ItemListColumns = {
  media: true,
  content: [
    { track: 'minmax(12rem, 2fr)', fields: true },
    { track: 'minmax(8rem, 1fr)', fields: true },
  ],
  actions: true,
};

/** A copy of the Elternportal selection templates (Einstellungen → Anmeldungen → Vorlagen), without its data layer. */
export function SelectionTemplatesDefault() {
  const [openIds, setOpenIds] = useState<ReadonlyArray<string>>([TEMPLATES[0]!.id]);
  const toggle = (id: string) =>
    setOpenIds((ids) => (ids.includes(id) ? ids.filter((openId) => openId !== id) : [...ids, id]));
  return (
    <div className='flex w-full max-w-3xl flex-col gap-section'>
      {TEMPLATES.map((template) => (
        <CollapsibleCard
          key={template.id}
          open={openIds.includes(template.id)}
          onOpenChange={() => toggle(template.id)}>
          <CardHeader
            actions={
              <>
                <SharingToggle shared={template.shared} />
                <IconAction label='Duplizieren' icon={<IconCopy />} />
                <IconAction label='Löschen' icon={<IconTrash />} />
              </>
            }>
            <TemplateName initial={template.name} />
          </CardHeader>
          {openIds.includes(template.id) && <TemplateValues initial={template.values} />}
        </CollapsibleCard>
      ))}
    </div>
  );
}

function TemplateName({ initial }: { initial: string }) {
  const [name, setName] = useState(initial);
  return (
    <InlineEdit aria-label='Name' placeholder='Name' value={name} onValueCommitted={setName} icon={<IconPencil />} />
  );
}

function SharingToggle({ shared }: { shared: boolean }) {
  const [pressed, setPressed] = useState(shared);
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Toggle size='icon-sm' pressed={pressed} onPressedChange={setPressed} aria-label='Geteilt'>
            <IconShare aria-hidden />
          </Toggle>
        }
      />
      <TooltipContent>Geteilt</TooltipContent>
    </Tooltip>
  );
}

function IconAction({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button type='button' intent='neutral' emphasis='ghost' size='icon-sm' aria-label={label}>
            {icon}
          </Button>
        }
      />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

let nextId = 0;

function TemplateValues({ initial }: { initial: ReadonlyArray<Value> }) {
  const [values, setValues] = useState(initial);
  const [focusId, setFocusId] = useState<string | null>(null);

  const add = () => {
    const id = `neu-${nextId++}`;
    setValues((current) => [...current, { id, label: '', key: '' }]);
    setFocusId(id);
  };
  const remove = (id: string) => setValues((current) => current.filter((value) => value.id !== id));

  return (
    <>
      <CardContent>
        {values.length > 0 ? (
          <SortableItemList
            aria-label='Werte'
            items={values}
            itemKey={(value) => value.id}
            columns={valueColumns}
            header={
              <ItemListHeader>
                <ItemListColumn>Bezeichnung</ItemListColumn>
                <ItemListColumn>Schlüssel</ItemListColumn>
              </ItemListHeader>
            }
            onReorder={setValues}>
            {(value, index) => (
              <Item>
                <ItemMedia>
                  <SortableItemHandle aria-label={`Wert ${index + 1} verschieben`} />
                </ItemMedia>
                <ItemContent>
                  <Input
                    emphasis='ghost'
                    autoFocus={value.id === focusId}
                    defaultValue={value.label}
                    aria-label={`Bezeichnung ${index + 1}`}
                    placeholder='Bezeichnung'
                    autoComplete='off'
                  />
                  <Input
                    emphasis='ghost'
                    defaultValue={value.key}
                    aria-label={`Schlüssel ${index + 1}`}
                    placeholder='Schlüssel'
                    autoComplete='off'
                    spellCheck={false}
                  />
                </ItemContent>
                <ItemActions>
                  <Button
                    type='button'
                    intent='neutral'
                    emphasis='ghost'
                    size='icon-sm'
                    tabIndex={-1}
                    aria-label={`Wert ${index + 1} löschen`}
                    onClick={() => remove(value.id)}>
                    <IconTrash />
                  </Button>
                </ItemActions>
              </Item>
            )}
          </SortableItemList>
        ) : (
          <p className='text-body text-muted-foreground'>Noch keine Werte.</p>
        )}
      </CardContent>
      <CardFooter>
        <Button type='button' intent='neutral' emphasis='ghost' size='sm' onClick={add}>
          <IconPlus />
          Wert hinzufügen
        </Button>
      </CardFooter>
    </>
  );
}
