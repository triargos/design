import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  FieldContent,
  FieldGroup,
  Icon,
  IconPlus,
  Input,
  Progress,
  Separator,
  StatusDot,
  Switch,
} from './pavo/index.ts';

// A whole page built from cards (`?page=settings`), to judge the card frames in context rather than one at a time.

const Message = UiSchema.TaggedEnum({
  UpdatedName: { name: Schema.String },
  UpdatedEmail: { email: Schema.String },
  Toggled: { key: Schema.String, checked: Schema.Boolean },
});

const Model = Schema.Struct({
  name: Schema.String,
  email: Schema.String,
  toggles: Schema.Record(Schema.String, Schema.Boolean),
});

const NOTIFICATIONS = [
  { key: 'mentions', label: 'Mentions', description: 'When someone @mentions you.' },
  { key: 'reviews', label: 'Review requests', description: 'When a change waits on you.' },
  { key: 'digest', label: 'Weekly digest', description: 'A summary every Monday.' },
] as const;

const MEMBERS = [
  { name: 'Ada Lovelace', email: 'ada@example.com', role: 'Owner', online: true },
  { name: 'Grace Hopper', email: 'grace@example.com', role: 'Admin', online: true },
  { name: 'Alan Turing', email: 'alan@example.com', role: 'Member', online: false },
] as const;

const DANGERS = [
  {
    key: 'transfer',
    title: 'Transfer ownership',
    description: 'Hand the project to another member. You stay on as an admin.',
    action: 'Transfer',
  },
  {
    key: 'delete',
    title: 'Delete project',
    description: 'Removes every file and member. Export anything you want to keep first.',
    action: 'Delete project',
  },
] as const;

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

export const SettingsPage = Html.component({
  name: 'SettingsPage',
  model: Model,
  message: Message,
}).make({
  init: () => ({
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    toggles: { mentions: true, reviews: true, digest: false },
  }),
  update: {
    UpdatedName: ($, { name }) => $.evolve({ name }),
    UpdatedEmail: ($, { email }) => $.evolve({ email }),
    Toggled: ($, { key, checked }) => $.evolve({ toggles: (t) => ({ ...t, [key]: checked }) }),
  },
  view: (h, model) =>
    h.main.class('mx-auto flex max-w-5xl flex-col gap-section p-page').children(
      h.header
        .class('flex flex-col gap-tight pb-section')
        .children(
          h.h1.class('text-title').children('Settings'),
          h.p.class('text-muted-foreground').children('Your profile, notifications and team.'),
        ),

      h.div.class('grid items-start gap-section md:grid-cols-2').children(
        Card(h).children(
          CardHeader(h).children(CardTitle(h).children('Profile'), CardDescription(h).children('How others see you.')),
          CardContent(h).children(
            FieldGroup(h).children(
              Field(h, {
                key: 'name',
                props: { invalid: model.name.trim() === '' },
                view: (field) =>
                  field.root(h.div).children(
                    field.label(h.label).children('Name'),
                    Input(h, {
                      element: field.control(h.input),
                      props: { value: model.name },
                      onUpdate: ({ value }) => Message.UpdatedName({ name: value }),
                    }),
                    field.error(h.div)?.children('A name is required.'),
                  ),
              }),
              Field(h, {
                key: 'email',
                props: { described: true },
                view: (field) =>
                  field.root(h.div).children(
                    field.label(h.label).children('Email'),
                    Input(h, {
                      element: field.control(h.input),
                      props: { value: model.email },
                      onUpdate: ({ value }) => Message.UpdatedEmail({ email: value }),
                    }).attr('type', 'email'),
                    field.description(h.p).children('Used for sign-in and notifications.'),
                  ),
              }),
            ),
          ),
          CardFooter(h).children(
            Button(h, { emphasis: 'ghost', size: 'sm' }).children('Reset'),
            Button(h, { intent: 'primary', size: 'sm' }).children('Save'),
          ),
        ),

        h.div.class('flex flex-col gap-section').children(
          Card(h).children(
            CardHeader(h).children(
              CardTitle(h).children('Notifications'),
              CardDescription(h).children('What we email you about.'),
            ),
            CardContent(h).children(
              FieldGroup(h).children(
                NOTIFICATIONS.flatMap((n, i) => [
                  i > 0 && Separator(h).key(`sep-${n.key}`),
                  Field(h, {
                    key: n.key,
                    props: { orientation: 'horizontal', described: true },
                    view: (field) =>
                      field.root(h.div).children(
                        FieldContent(h).children(
                          field.label(h.label).children(n.label),
                          field.description(h.p).children(n.description),
                        ),
                        Switch(h, {
                          element: field.control(h.button),
                          props: { checked: model.toggles[n.key] ?? false },
                          onToggle: ({ checked }) => Message.Toggled({ key: n.key, checked }),
                        }),
                      ),
                  }),
                ]),
              ),
            ),
          ),

          Card(h).children(
            CardHeader(h, { actions: [Badge(h, { intent: 'info' }).children('Pro')] }).children(
              CardTitle(h).children('Usage'),
              CardDescription(h).children('Resets on the 1st.'),
            ),
            CardContent(h).children(
              Progress(h, { props: { value: 72 }, label: 'Storage, 7.2 of 10 GB', showValue: true }),
            ),
          ),
        ),

        Card(h)
          .class('md:col-span-2')
          .children(
            CardHeader(h, {
              actions: [Button(h, { size: 'sm' }).children(Icon(h, IconPlus, { inline: 'inline-start' }), 'Invite')],
            }).children(CardTitle(h).children('Team'), CardDescription(h).children('Three people on this project.')),
            CardContent(h).children(
              h.ul
                .attr('data-edge', '')
                .class('flex flex-col divide-y divide-(--edge)')
                .children(
                  MEMBERS.map((m) =>
                    h.li
                      .key(m.email)
                      .class('flex items-center gap-related px-container py-related')
                      .children(
                        h.span
                          .class(
                            'grid size-9 shrink-0 place-items-center rounded-full bg-muted text-sm font-medium text-muted-foreground',
                          )
                          .children(initials(m.name)),
                        h.div
                          .class('flex min-w-0 flex-1 flex-col')
                          .children(
                            h.span.class('font-medium').children(m.name),
                            h.span.class('truncate text-sm text-muted-foreground').children(m.email),
                          ),
                        h.span
                          .class('inline-flex items-center gap-related text-sm text-muted-foreground')
                          .children(
                            StatusDot(h, { intent: m.online ? 'success' : 'neutral' }),
                            m.online ? 'Online' : 'Away',
                          ),
                        Badge(h, { emphasis: 'outline' }).children(m.role),
                      ),
                  ),
                ),
            ),
          ),

        Card(h, { intent: 'destructive', emphasis: 'subtle' })
          .class('md:col-span-2')
          .children(
            CardHeader(h).children(
              CardTitle(h).children('Danger zone'),
              CardDescription(h).children('These cannot be undone.'),
            ),
            CardContent(h).children(
              h.ul
                .attr('data-edge', '')
                .class('flex flex-col divide-y divide-(--edge)')
                .children(
                  DANGERS.map((d) =>
                    h.li
                      .key(d.key)
                      .class('flex items-center gap-section px-container py-container')
                      .children(
                        h.div
                          .class('flex min-w-0 flex-1 flex-col gap-tight')
                          .children(
                            h.span.class('font-medium').children(d.title),
                            h.span.class('text-sm text-muted-foreground').children(d.description),
                          ),
                        Button(
                          h,
                          d.key === 'delete'
                            ? { intent: 'destructive', size: 'sm' }
                            : { emphasis: 'outline', size: 'sm' },
                        )
                          .class('shrink-0')
                          .children(d.action),
                      ),
                  ),
                ),
            ),
          ),
      ),
    ),
});
