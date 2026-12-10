import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  FieldContent,
  FieldGroup,
  FieldSeparator,
  Icon,
  IconChevronDown,
  Input,
  Switch,
} from '../../pavo/index.ts';

const DIGESTS = [
  { value: 'instant', label: 'Instantly' },
  { value: 'daily', label: 'Daily' },
] as const;

const Digest = Schema.Literals(DIGESTS.map(({ value }) => value));

const isDigest = Schema.is(Digest);

const Message = UiSchema.TaggedEnum({
  UpdatedReplyTo: { replyTo: Schema.String },
  PickedDigest: { digest: Digest },
  ToggledMentions: { checked: Schema.Boolean },
});

/**
 * Settings: `orientation: 'horizontal'` puts the label and description beside the control. Beside an input or a
 * select, a label alone centers on the field. The select is a native `<select>` on the field surface (Select is not
 * ported).
 */
export default Html.component({
  name: 'FieldHorizontal',
  model: Schema.Struct({ replyTo: Schema.String, digest: Digest, mentions: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ replyTo: 'team@acme.com', digest: 'instant' as const, mentions: true }),
  update: {
    UpdatedReplyTo: ($, { replyTo }) => $.evolve({ replyTo }),
    PickedDigest: ($, { digest }) => $.evolve({ digest }),
    ToggledMentions: ($, { checked }) => $.evolve({ mentions: checked }),
  },
  view: (h, model) =>
    Card(h)
      .class('w-full max-w-xl')
      .children(
        CardHeader(h).children(
          CardTitle(h).children('Notifications'),
          CardDescription(h).children('How you hear about changes to your tasks.'),
        ),
        CardContent(h).children(
          FieldGroup(h).children(
            Field(h, {
              key: 'reply-to',
              props: { orientation: 'horizontal' },
              view: (field) =>
                field.root(h.div).children(
                  FieldContent(h).children(field.label(h.label).children('Reply-to address')),
                  Input(h, {
                    element: field.control(h.input),
                    props: { value: model.replyTo },
                    onUpdate: ({ value }) => Message.UpdatedReplyTo({ replyTo: value }),
                    className: 'w-full max-w-48',
                  }).attr('type', 'email'),
                ),
            }),
            FieldSeparator(h),
            Field(h, {
              key: 'digest',
              props: { orientation: 'horizontal', described: true },
              view: (field) =>
                field.root(h.div).children(
                  FieldContent(h).children(
                    field.label(h.label).children('Email'),
                    field.description(h.p).children('Each update as it happens, or one email in the morning.'),
                  ),
                  h.div.class('relative w-full max-w-48').children(
                    field
                      .control(h.select)
                      .class(
                        'field-surface field-surface-self flex h-control w-full appearance-none items-center pr-[calc(var(--field-text-pad)+var(--spacing-icon)+var(--spacing-related))] pl-(--field-text-pad) text-control whitespace-nowrap max-md:text-[1rem]',
                      )
                      .value(model.digest)
                      .on('change', ({ value }) =>
                        isDigest(value) ? Message.PickedDigest({ digest: value }) : undefined,
                      )
                      .children(
                        DIGESTS.map(({ value, label }) => h.option.key(value).attr('value', value).children(label)),
                      ),
                    Icon(h, IconChevronDown).class(
                      'pointer-events-none absolute top-1/2 right-[calc(var(--spacing-item)-1px)] size-icon -translate-y-1/2 text-faint-foreground',
                    ),
                  ),
                ),
            }),
            FieldSeparator(h),
            Field(h, {
              key: 'mentions',
              props: { orientation: 'horizontal', described: true },
              view: (field) =>
                field.root(h.div).children(
                  FieldContent(h).children(
                    field.label(h.label).children('Mentions only'),
                    field.description(h.p).children('Skip updates unless someone mentions you.'),
                  ),
                  Switch(h, {
                    element: field.control(h.button),
                    props: { checked: model.mentions },
                    onToggle: ({ checked }) => Message.ToggledMentions({ checked }),
                  }),
                ),
            }),
          ),
        ),
      ),
});
