import { Schema } from 'effect';
import { Component, UiSchema } from 'effect/ui';
import { Html, HtmlCommand } from 'effect/ui/html';

import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Icon,
  IconChevronRight,
  IconCopy,
  IconPencil,
  IconPlus,
  IconTrash,
} from '../../pavo/index.ts';
import { IconGripVertical } from './icons.ts';
import { Item, ItemActions, ItemContent, ItemList, ItemMedia, ItemTitle } from './item.ts';

// `CollapsibleCard`, `InlineEdit` and `SortableItemList` are not ported to Pavo: this example draws them with plain
// elements and the React kit's classes. The rows' grips don't drag.

const LISTS = [
  { id: 'diet', name: 'Diet', values: ['Vegetarian', 'Vegan', 'Halal'] },
  { id: 'size', name: 'T-shirt size', values: ['S', 'M', 'L'] },
] as const;

const Message = UiSchema.TaggedEnum({
  ToggledDiet: {},
  ToggledSize: {},
  ClickedName: {},
  UpdatedDraft: { value: Schema.String },
  CommittedDraft: {},
  CancelledDraft: {},
});

const NameButton = Html.ref('CardCollapsible.name', 'button');
const NameInput = Html.ref('CardCollapsible.nameInput', 'input');
const focused = () => Component.noop;

/** The toggle before the title: a chevron that turns down while open, named by the title. */
const CardToggle = <M>(h: Html.H<M>, options: { open: boolean; titleId: string; onToggle: M }) =>
  h.button
    .attrs({
      type: 'button',
      'aria-expanded': options.open ? 'true' : 'false',
      'aria-controls': options.open ? `${options.titleId}-content` : undefined,
      'aria-labelledby': options.titleId,
    })
    .class(
      'hit-area relative -ml-[calc(var(--spacing-icon)/4)] flex size-icon shrink-0 items-center justify-center rounded-control-sm text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/24',
      "before:absolute before:inset-[calc((var(--spacing-icon)-var(--spacing-control-sm))/2)] before:content-['']",
    )
    .on('click', options.onToggle)
    .children(
      Icon(h, IconChevronRight).class(
        'size-icon-sm transition-transform duration-move ease-move in-aria-expanded:rotate-90 motion-reduce:transition-none',
      ),
    );

const ListActions = <M>(h: Html.H<M>, name: string) => [
  Button(h, { emphasis: 'ghost', size: 'icon-sm' })
    .attrs({ 'aria-label': `Duplicate ${name}` })
    .children(Icon(h, IconCopy)),
  Button(h, { emphasis: 'ghost', size: 'icon-sm' })
    .attrs({ 'aria-label': `Delete ${name}` })
    .children(Icon(h, IconTrash)),
];

/** The content and footer: closed, they unmount. */
const ListValues = <M>(h: Html.H<M>, titleId: string, values: ReadonlyArray<string>) => [
  CardContent(h)
    .attrs({ id: `${titleId}-content` })
    .class('mb-card-inset')
    .children(
      ItemList(h, {
        items: values,
        itemKey: (value) => value,
        item: (value) =>
          Item(h).children(
            ItemMedia(h).children(
              h.button
                .attrs({ type: 'button', 'aria-label': `Move ${value}` })
                .class(
                  'hit-area relative -my-[calc((var(--spacing-control-xs)-var(--spacing-icon))/2)] -mr-[calc((var(--spacing-control-xs)-var(--spacing-icon))/2)] -ml-[calc((var(--spacing-control-xs)-var(--spacing-icon))/2+4px)] flex size-control-xs shrink-0 cursor-grab touch-none items-center justify-center rounded-control-sm text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/24',
                )
                .children(Icon(h, IconGripVertical).class('size-icon')),
            ),
            ItemContent(h).children(ItemTitle(h).children(value)),
            ItemActions(h).children(
              Button(h, { emphasis: 'ghost', size: 'icon-sm' })
                .attrs({ 'aria-label': `Delete ${value}` })
                .children(Icon(h, IconTrash)),
            ),
          ),
      }),
    ),
  CardFooter(h)
    .class('mt-card-band mb-[calc(var(--spacing-card-band)+var(--spacing-card-inset))]')
    .children(
      Button(h, { emphasis: 'ghost', size: 'sm' }).children(Icon(h, IconPlus, { inline: 'inline-start' }), 'Add value'),
    ),
];

/**
 * A collapsible card: a toggle before the title folds the content and footer away. The first card starts open; the
 * second renames itself in place: an inline edit as its title, which also names the toggle.
 */
export default Html.component({
  name: 'CardCollapsible',
  model: Schema.Struct({
    dietOpen: Schema.Boolean,
    sizeOpen: Schema.Boolean,
    name: Schema.String,
    // The name being typed, while the field is open.
    draft: Schema.NullOr(Schema.String),
  }),
  message: Message,
}).make({
  init: () => ({ dietOpen: true, sizeOpen: false, name: LISTS[1].name, draft: null }),
  update: {
    ToggledDiet: ($) => $.evolve({ dietOpen: (open) => !open }),
    ToggledSize: ($) => $.evolve({ sizeOpen: (open) => !open }),
    ClickedName: ($) => $.evolve({ draft: $.model.name }).run(HtmlCommand.focus(NameInput, focused)),
    UpdatedDraft: ($, { value }) => $.evolve({ draft: value }),
    // Enter or leaving the field: a name that isn't blank replaces the old one.
    CommittedDraft: ($) => {
      if ($.model.draft === null) return $.model;
      const name = $.model.draft.trim();
      return $.evolve({ name: name === '' ? $.model.name : name, draft: null }).run(
        HtmlCommand.focus(NameButton, focused),
      );
    },
    CancelledDraft: ($) => $.evolve({ draft: null }).run(HtmlCommand.focus(NameButton, focused)),
  },
  view: (h, model) =>
    h.div.class('flex w-full max-w-xl flex-col gap-section').children(
      Card(h)
        .class('pb-0')
        .children(
          CardHeader(h, { actions: ListActions(h, LISTS[0].name) }).children(
            h.div
              .class('flex items-center gap-3')
              .children(
                CardToggle(h, { open: model.dietOpen, titleId: 'card-diet', onToggle: Message.ToggledDiet() }),
                CardTitle(h).attrs({ id: 'card-diet' }).children(LISTS[0].name),
              ),
          ),
          model.dietOpen && ListValues(h, 'card-diet', LISTS[0].values),
        ),
      Card(h)
        .class('pb-0')
        .children(
          CardHeader(h, { actions: ListActions(h, model.name) }).children(
            h.div.class('flex items-center gap-3').children(
              CardToggle(h, { open: model.sizeOpen, titleId: 'card-size', onToggle: Message.ToggledSize() }),
              // The inline edit: a ghost button that turns into a bare field on click; Escape puts the name back.
              h.div.class('w-0 min-w-0 flex-auto').children(
                model.draft === null
                  ? h.h2.children(
                      Button(h, {
                        element: h.button.ref(NameButton),
                        emphasis: 'ghost',
                        size: 'sm',
                        onPress: Message.ClickedName(),
                      })
                        .attrs({ 'aria-labelledby': 'card-size', 'aria-description': 'Name' })
                        .class(
                          'max-w-full ps-[calc(var(--spacing-item)-1px)] -my-[calc((var(--spacing-control-sm)-1.5rem)/2)] text-subheading',
                        )
                        .children(
                          h.span.attrs({ id: 'card-size' }).class('truncate').children(model.name),
                          h.span
                            .attrs({ 'aria-hidden': 'true', 'data-icon': 'inline-end' })
                            .class('flex text-muted-foreground [&>svg]:size-icon-sm!')
                            .children(Icon(h, IconPencil)),
                        ),
                    )
                  : h.input
                      .ref(NameInput)
                      .attrs({ id: 'card-size', 'aria-label': 'Name', autocomplete: 'off' })
                      .value(model.draft)
                      .class(
                        'h-control-sm w-full min-w-0 bg-transparent ps-item text-subheading outline-none -my-[calc((var(--spacing-control-sm)-1.5rem)/2)]',
                      )
                      .on('input', ({ value }) => Message.UpdatedDraft({ value }))
                      .on(
                        'keydown',
                        ({ key, composing }) =>
                          composing
                            ? undefined
                            : key === 'Enter'
                              ? Message.CommittedDraft()
                              : key === 'Escape'
                                ? Message.CancelledDraft()
                                : undefined,
                        { preventDefault: true },
                      )
                      .on('blur', Message.CommittedDraft()),
              ),
            ),
          ),
          model.sizeOpen && ListValues(h, 'card-size', LISTS[1].values),
        ),
    ),
});
