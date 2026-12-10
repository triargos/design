import { Effect, Schema, Stream } from 'effect';
import { Command, Component, Subscription, UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Button, Icon, IconCheck, IconChevronRight, IconCopy } from '../pavo/index.ts';
import { CopyText } from './theme.ts';
import { prose } from './prose.ts';

const Message = UiSchema.TaggedEnum({
  ClickedToggleCode: {},
  ClickedCopy: {},
  Copied: {},
  ClearedCopied: {},
});

/**
 * One example as a page section (`ExampleSection` in `docs/kit/blocks.tsx`, docs mode): the title, the description,
 * the example on a hairline frame and, under it, its code behind "Show code".
 */
export const ExampleSection = Html.component({
  name: 'ExampleSection',
  props: Schema.Struct({
    title: Schema.String,
    description: Schema.optional(Schema.String),
    source: Schema.String,
    bare: Schema.Boolean,
  }),
  // `copies` counts each copy, so the check's timer restarts for every one.
  model: Schema.Struct({ open: Schema.Boolean, copied: Schema.Boolean, copies: Schema.Number }),
  message: Message,
  slots: ['example'],
})
  .make({
    init: () => ({ open: false, copied: false, copies: 0 }),
    update: {
      ClickedToggleCode: ($) => $.evolve({ open: (open) => !open }),
      ClickedCopy: ($) =>
        $.run(CopyText.make({ text: $.props.source.trimEnd() }).pipe(Command.map(() => Message.Copied()))),
      Copied: ($) => $.evolve({ copied: true, copies: (copies) => copies + 1 }),
      ClearedCopied: ($) => $.evolve({ copied: false }),
    },
    // The check shows for 1.5s, then the copy icon comes back.
    subscriptions: ({ model }) => [
      model.copied &&
        Subscription.make('copiedCheck', model.copies, () =>
          Stream.fromEffect(Effect.sleep(1500)).pipe(Stream.as(Message.ClearedCopied())),
        ),
    ],
    view: (h, model) => {
      const { title, description, source, bare } = h.props;
      const codeId = `code-${title.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}`;
      return h.section
        .attrs({ 'data-slot': 'foundation-section', 'data-title': title })
        .class('flex flex-col gap-section')
        .children(
          h.div
            .class('flex flex-col gap-tight')
            .children(
              h.h2.class('text-body font-medium').children(title),
              description !== undefined &&
                h.p.class('max-w-prose text-body text-pretty text-muted-foreground').children(prose(h, description)),
            ),
          h.div
            .attrs({ 'data-slot': 'preview', 'data-title': title })
            .class(
              'min-w-0 overflow-hidden rounded-card border border-border [--outer-inset:calc(--spacing(1)+1px)] [--outer-radius:var(--radius-card)]',
            )
            .children(
              h.div
                .class(
                  'flex min-h-36 flex-wrap items-center gap-related bg-background p-container md:p-page',
                  bare ? 'block *:mx-auto [&>.contents>*]:mx-auto' : 'justify-center',
                )
                .children(h.slots.example),
              h.div.class('border-t border-border bg-shell px-1 pb-1').children(
                h.div.attr('data-slot', 'example-code').children(
                  h.div.class('flex items-center justify-between gap-related px-1 pt-1').children(
                    Button(h, { emphasis: 'ghost', size: 'sm', onPress: Message.ClickedToggleCode() })
                      .attrs({ 'aria-expanded': model.open ? 'true' : 'false', 'aria-controls': codeId })
                      .class('text-muted-foreground')
                      .children(
                        Icon(h, IconChevronRight, { inline: 'inline-start' }).class(
                          'transition-transform duration-150',
                          model.open && 'rotate-90',
                        ),
                        model.open ? 'Hide code' : 'Show code',
                      ),
                    Button(h, { emphasis: 'ghost', size: 'icon-sm', onPress: Message.ClickedCopy() })
                      .attr('aria-label', model.copied ? 'Copied' : 'Copy code')
                      .class('text-muted-foreground')
                      .children(Icon(h, model.copied ? IconCheck : IconCopy)),
                  ),
                  model.open &&
                    h.div.class('mx-0 my-1 flex').children(
                      h.pre
                        .attrs({ id: codeId, tabindex: '0', 'aria-label': `${title} code` })
                        .class(
                          'max-h-120 min-w-0 flex-1 overflow-auto rounded-inner border border-(--edge) bg-card p-section font-mono text-caption text-foreground',
                        )
                        .children(h.code.children(source.trimEnd())),
                    ),
                ),
              ),
            ),
        );
    },
  })
  .pipe(Component.provide(CopyText.layer));
