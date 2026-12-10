import { describe, it, layer } from '@effect/vitest';
import { Effect, Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';
import { HtmlLocator, HtmlPlay, HtmlScene } from 'effect/ui/html/testing';
import { TestHost } from 'effect/ui/testing';

import { Checkbox } from './checkbox.ts';
import { Field } from './field.ts';
import { Input } from './input.ts';
import { Switch } from './switch.ts';

const Message = UiSchema.TaggedEnum({
  UpdatedName: { name: Schema.String },
  ToggledNotify: { checked: Schema.Boolean },
  ToggledTerms: { checked: Schema.Boolean },
});

// A form as an app writes one: every control drawn on its Field's control part.
const Form = Html.component({
  name: 'Form',
  model: Schema.Struct({ name: Schema.String, notify: Schema.Boolean, terms: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ name: '', notify: false, terms: false }),
  update: {
    UpdatedName: ($, { name }) => $.evolve({ name }),
    ToggledNotify: ($, { checked }) => $.evolve({ notify: checked }),
    ToggledTerms: ($, { checked }) => $.evolve({ terms: checked }),
  },
  view: (h, model) =>
    h.form.children(
      Field(h, {
        key: 'name',
        props: { invalid: model.name === '', described: true, required: true },
        view: (field) =>
          field.root(h.div).children(
            field.label(h.label).children('Name'),
            Input(h, {
              element: field.control(h.input),
              props: { value: model.name },
              onUpdate: ({ value }) => Message.UpdatedName({ name: value }),
            }),
            field.description(h.p).children('Shown on your profile.'),
            field.error(h.div)?.children('A name is required.'),
          ),
      }),
      Field(h, {
        key: 'notify',
        props: { orientation: 'horizontal' },
        view: (field) =>
          field.root(h.div).children(
            field.label(h.label).children('Notifications'),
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
              onToggle: ({ checked }) => Message.ToggledTerms({ checked }),
            }),
            field.label(h.label).children('I accept the terms'),
          ),
      }),
    ),
});

const name = HtmlLocator.role('textbox', { name: 'Name' });
const notify = HtmlLocator.role('switch', { name: 'Notifications' });
const terms = HtmlLocator.role('checkbox', { name: 'I accept the terms' });

describe('controls in a Field', () => {
  it.effect('names the input by its label and shows the error until it is filled', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(Form, {});
      s.expect(name)
        .toHaveAttribute('aria-invalid', 'true')
        .expect(HtmlLocator.role('alert'))
        .toHaveText('A name is required.')
        .type(name, 'Ada')
        .expect(name)
        .toHaveValue('Ada')
        .expect(name)
        .toHaveAttribute('aria-invalid', false)
        .expect(HtmlLocator.role('alert'))
        .toBeAbsent();
    }),
  );

  it.effect('writes the variants as data attributes', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(Form, {});
      s.expect(notify).toHaveAttribute('data-size', 'default').expect(terms).toHaveAttribute('data-shape', 'square');
    }),
  );

  it.effect('toggles the switch its label names', () =>
    Effect.gen(function* () {
      const s = yield* HtmlScene.make(Form, {});
      s.click(notify).expect(notify).toHaveAttribute('aria-checked', 'true');
    }),
  );
});

// The Checkbox is a headless component, whose `update` a Scene doesn't run: a Play mounts it for real.
layer(TestHost.layer(), { buildPerTest: true })('a Checkbox in a Field', (it) => {
  it.effect('toggles from its label', () =>
    Effect.gen(function* () {
      const play = yield* HtmlPlay.make(Form, {});
      yield* play.click(terms);
      yield* play.expect(terms).toHaveAttribute('aria-checked', 'true');
      yield* play.click(terms);
      yield* play.expect(terms).toHaveAttribute('aria-checked', 'false');
    }),
  );
});
