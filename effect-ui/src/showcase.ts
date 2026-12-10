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
  FieldGroup,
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
          Button(h, { props: { disabled: true } }).children('Disabled'),
          PendingButton(h, {
            key: 'save',
            props: { pending: model.saving, intent: 'primary' },
            onEmit: { Pressed: () => Message.ClickedSave() },
            slots: { label: 'Save changes' },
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
          Field(h, {
            key: 'name',
            props: { invalid: model.name.trim() === '', required: true, described: true },
            view: (field) =>
              field.root(h.div).children(
                field.label(h.label).children('Name'),
                Input(h, {
                  element: field.control(h.input),
                  props: { value: model.name },
                  onUpdate: ({ value }) => Message.UpdatedName({ name: value }),
                }).attr('placeholder', 'Ada Lovelace'),
                field.description(h.p).children('Shown on your profile.'),
                field.error(h.div)?.children('A name is required.'),
              ),
          }),
          Field(h, {
            key: 'bio',
            props: { described: true },
            view: (field) =>
              field.root(h.div).children(
                field.label(h.label).children('Bio'),
                Textarea(h, {
                  element: field.control(h.textarea),
                  props: { value: model.bio },
                  onUpdate: ({ value }) => Message.UpdatedBio({ bio: value }),
                }).attr('rows', '3'),
                field.description(h.p).children(`${model.bio.length} characters`),
              ),
          }),
          Field(h, {
            key: 'notify',
            props: { orientation: 'horizontal', described: true },
            view: (field) =>
              field.root(h.div).children(
                FieldContent(h).children(
                  field.label(h.label).children('Notifications'),
                  field.description(h.p).children('Email me when something changes.'),
                ),
                Switch(h, {
                  element: field.control(h.button),
                  props: { checked: model.notify },
                  onToggle: ({ checked }) => Message.ToggledNotify({ checked }),
                }),
              ),
          }),
          Field(h, {
            key: 'terms',
            props: { orientation: 'horizontal' },
            view: (field) =>
              field.root(h.div).children(
                Checkbox(h, {
                  element: field.control(h.button),
                  props: { checked: model.terms },
                  onEmit: { Toggled: ({ checked }) => Message.ToggledTerms({ checked }) },
                }),
                field.label(h.label).children('I accept the terms'),
              ),
          }),
        ),
        h.div.class('flex items-center gap-related').children(
          Toggle(h, {
            props: { pressed: model.bold },
            onToggle: ({ pressed }) => Message.ToggledBold({ pressed }),
          }).children('Bold'),
          Input(h, { props: { value: '' }, emphasis: 'ghost' }).attrs({
            'aria-label': 'Ghost input',
            placeholder: 'Ghost input',
          }),
        ),
      ),

      section(h, 'Progress, skeleton, separator').children(
        Progress(h, { props: { value: model.progress }, label: 'Uploading', showValue: true }),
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
              EmptyTitle(h).children('No members yet'),
              EmptyDescription(h).children('Invite people to work on this project.'),
              EmptyContent(h).children(Button(h, { intent: 'primary' }).children('Invite')),
            ),
          ),
          CardFooter(h).children(Button(h, { emphasis: 'ghost', size: 'sm' }).children('Cancel')),
        ),
      ),
    ),
});
