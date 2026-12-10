import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import {
  Alert,
  AlertAction,
  AlertContent,
  alertActionButton,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Icon,
  IconPlus,
  IconSearch,
  INTENTS,
  Input,
  Kbd,
  KbdGroup,
  PendingButton,
  Progress,
  Separator,
  Skeleton,
  Spinner,
  StatusDot,
  Switch,
  Textarea,
  Toggle,
} from './pavo/index.ts';

const Message = UiSchema.TaggedEnum({
  UpdatedName: { name: Schema.String },
  UpdatedBio: { bio: Schema.String },
  ToggledNotify: { checked: Schema.Boolean },
  ToggledTerms: { checked: Schema.Boolean },
  ToggledBold: { pressed: Schema.Boolean },
  ClickedSave: {},
  ClickedDone: {},
  ClickedStep: {},
});

const Model = Schema.Struct({
  name: Schema.String,
  bio: Schema.String,
  notify: Schema.Boolean,
  terms: Schema.Boolean,
  bold: Schema.Boolean,
  saving: Schema.Boolean,
  progress: Schema.Number,
});

const section = <M>(h: Html.H<M>, title: string) =>
  h.section
    .class('flex flex-col gap-related')
    .forward((body) =>
      h.div.class('flex flex-col gap-section').children(h.h2.class('text-heading').children(title), body),
    );

export const Showcase = Html.component({
  name: 'Showcase',
  model: Model,
  message: Message,
}).make({
  init: () => ({ name: '', bio: '', notify: true, terms: false, bold: false, saving: false, progress: 40 }),
  update: {
    UpdatedName: ($, { name }) => $.evolve({ name }),
    UpdatedBio: ($, { bio }) => $.evolve({ bio }),
    ToggledNotify: ($, { checked }) => $.evolve({ notify: checked }),
    ToggledTerms: ($, { checked }) => $.evolve({ terms: checked }),
    ToggledBold: ($, { pressed }) => $.evolve({ bold: pressed }),
    ClickedSave: ($) => $.evolve({ saving: true }),
    ClickedDone: ($) => $.evolve({ saving: false }),
    ClickedStep: ($) => $.evolve({ progress: (p) => (p >= 100 ? 0 : p + 20) }),
  },
  view: (h, model) =>
    h.main.class('mx-auto flex max-w-3xl flex-col gap-12 p-page').children(
      h.h1.class('text-title').children('Pavo on effect/ui'),

      section(h, 'Button').children(
        h.div
          .class('flex flex-wrap items-center gap-related')
          .children(INTENTS.map((intent) => Button(h, { intent }).key(intent).children(intent))),
        h.div.class('flex flex-wrap items-center gap-related').children(
          Button(h, { emphasis: 'subtle' }).children('Subtle'),
          Button(h, { emphasis: 'outline' }).children('Outline'),
          Button(h, { emphasis: 'ghost' }).children('Ghost'),
          Button(h, { size: 'sm' }).children(Icon(h, IconPlus, { inline: 'inline-start' }), 'Small'),
          Button(h, { size: 'icon' }).attr('aria-label', 'Search').children(Icon(h, IconSearch)),
          Button(h, { disabled: true }).children('Disabled'),
          PendingButton(h, {
            intent: 'primary',
            pending: model.saving,
            onPress: Message.ClickedSave(),
            children: ['Save changes'],
          }),
          model.saving && Button(h, { emphasis: 'ghost', onPress: Message.ClickedDone() }).children('Finish'),
        ),
      ),

      section(h, 'Badge, status, kbd, spinner').children(
        h.div.class('flex flex-wrap items-center gap-related').children(
          INTENTS.map((intent) => Badge(h, { intent }).key(intent).children(intent)),
          Badge(h, { intent: 'success', emphasis: 'solid', shape: 'pill' }).children('12'),
          Badge(h, { color: 'var(--category-3)' }).children('Category'),
        ),
        h.div
          .class('flex flex-wrap items-center gap-section')
          .children(
            h.span
              .class('inline-flex items-center gap-related')
              .children(StatusDot(h, { intent: 'success' }), 'Online'),
            h.span.class('inline-flex items-center gap-related').children(StatusDot(h, { intent: 'warning' }), 'Away'),
            KbdGroup(h).children(Kbd(h).children('⌘'), Kbd(h).children('K')),
            Spinner(h, { className: 'text-muted-foreground' }),
          ),
      ),

      section(h, 'Alert').children(
        Alert(h).children(AlertContent(h).children('A new version is available.')),
        Alert(h, { intent: 'warning' }).children(
          AlertContent(h).children('Your trial ends in three days.'),
          AlertAction(h).children(Button(h, alertActionButton('warning')).children('Upgrade')),
        ),
        Alert(h, { intent: 'destructive' }).children(AlertContent(h).children('The import failed.')),
      ),

      section(h, 'Field').children(
        FieldGroup(h).children(
          Field(h, { invalid: model.name.trim() === '' }).children(
            FieldLabel(h, { for: 'name', text: 'Name', required: true }),
            Input(h, { value: model.name, onUpdate: (name) => Message.UpdatedName({ name }) }).attrs({
              id: 'name',
              placeholder: 'Ada Lovelace',
              'aria-invalid': model.name.trim() === '' ? 'true' : undefined,
            }),
            FieldError(h, { errors: [model.name.trim() === '' ? 'A name is required.' : null] }),
          ),
          Field(h).children(
            FieldLabel(h, { for: 'bio', text: 'Bio' }),
            Textarea(h, { value: model.bio, onUpdate: (bio) => Message.UpdatedBio({ bio }) }).attrs({
              id: 'bio',
              rows: '3',
            }),
            FieldDescription(h).children(`${model.bio.length} characters`),
          ),
          Field(h, { orientation: 'horizontal' }).children(
            FieldContent(h).children(
              FieldLabel(h, { for: 'notify', text: 'Notifications' }),
              FieldDescription(h).children('Email me when something changes.'),
            ),
            Switch(h, {
              checked: model.notify,
              onToggle: (checked) => Message.ToggledNotify({ checked }),
            }).attr('id', 'notify'),
          ),
          Field(h, { orientation: 'horizontal' }).children(
            Checkbox(h, {
              id: 'terms',
              checked: model.terms,
              onToggle: (checked) => Message.ToggledTerms({ checked }),
            }),
            FieldLabel(h, { for: 'terms', text: 'I accept the terms' }),
          ),
        ),
        h.div.class('flex items-center gap-related').children(
          Toggle(h, { pressed: model.bold, onToggle: (pressed) => Message.ToggledBold({ pressed }) }).children('Bold'),
          Input(h, { value: '', emphasis: 'ghost' }).attrs({
            'aria-label': 'Ghost input',
            placeholder: 'Ghost input',
          }),
        ),
      ),

      section(h, 'Progress, skeleton, separator').children(
        Progress(h, { value: model.progress, label: 'Uploading', showValue: true }),
        h.div.children(Button(h, { size: 'sm', onPress: Message.ClickedStep() }).children('Step')),
        Separator(h),
        h.div
          .class('flex items-center gap-related')
          .children(
            Skeleton(h, { className: 'size-10 rounded-full' }),
            h.div
              .class('flex flex-1 flex-col gap-tight')
              .children(Skeleton(h, { className: 'h-4 w-1/2' }), Skeleton(h, { className: 'h-4 w-1/3' })),
          ),
      ),

      section(h, 'Card, empty').children(
        Card(h).children(
          CardHeader(h, { actions: [Button(h, { size: 'sm' }).children('Edit')] }).children(
            CardTitle(h).children('Team'),
            CardDescription(h).children('Who can see this project.'),
          ),
          CardContent(h).children(
            Empty(h, { size: 'sm' }).children(
              EmptyMedia(h),
              EmptyTitle(h, { size: 'sm' }).children('No members yet'),
              EmptyDescription(h).children('Invite people to work on this project.'),
              EmptyContent(h, { size: 'sm' }).children(Button(h, { intent: 'primary' }).children('Invite')),
            ),
          ),
          CardFooter(h).children(Button(h, { emphasis: 'ghost', size: 'sm' }).children('Cancel')),
        ),
      ),
    ),
});
