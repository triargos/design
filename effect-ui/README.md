# Pavo on effect/ui

Pavo's primitives as [`effect/ui`](https://effect.website) view functions (`effect@4.2.1`), styled with the React kit's
classes and tokens. Replaces the Foldkit experiment (branch `foldkit`): effect/ui is where Foldkit's model went, and its
kit (`effect/ui/kit`) brings the headless parts.

```sh
pnpm install              # at the repo root
cd effect-ui && pnpm dev  # the docs site, http://localhost:5173 (/settings for a whole page of cards)
pnpm typecheck
```

## The docs site

`src/site/` mirrors the React docs (https://pavo.proschule.de), live at https://effect.pavo.proschule.de: the same
sidebar, URLs and theme picker. Its page list is read from the React docs (`docs/{foundations,components,patterns}`)
at build time, so it follows them. A ported page opens here with its examples rebuilt in effect/ui and their source
behind "Show code"; the rest are greyed and open the React page.

To port a page, add `src/docs/<slug>/`: one module per React example (`docs/examples/<slug>/*.tsx`), each
default-exporting a component (`staticExample` for one without state), and a `page.ts` default-exporting the
`DocsPage`, with the section titles and descriptions of the React page's `ExampleSection`s. `src/docs/index.ts` picks
the folder up; `src/docs/button/` is the reference.

## Use in an app

- Stylesheet: import `src/styles.css`, or copy its imports: `tailwindcss`, `tw-animate-css`, the kit's `tailwind.css`
  and `inter.css`, then `pavo/pavo.css`, and an `@source` for your own views. Render the branded colors once with
  `brandingThemeCss(theme)` into a `<style>` (`src/main.ts`).
- `tsconfig`: effect/ui needs `strict` and `exactOptionalPropertyTypes`.
- Shared with the React kit, imported, not copied: the tokens (`tailwind.css`), `INTENTS` and `EMPHASES`, the theme
  generator. The component styles are this package's own (`pavo/*.css`).

## Conventions

Every component is called the same way, and is styled the same way.

```ts
Button(h, { intent: 'primary', size: 'sm', onPress: Message.ClickedSave() }).children('Save');
Switch(h, { props: { checked: model.notify }, onToggle: ({ checked }) => Message.ToggledNotify({ checked }) });
Checkbox(h, {
  key: 'terms',
  props: { checked: model.terms },
  onToggle: ({ checked }) => Message.ToggledTerms({ checked }),
});
PendingButton(h, {
  key: 'save',
  intent: 'primary',
  props: { pending: model.saving },
  onPress: Message.ClickedSave(),
  label: 'Save',
});
Card(h, { intent: 'destructive', emphasis: 'subtle' }).class('md:col-span-2').children(/* … */);
```

**One options shape.** `Component(h, options)`, where `options` holds:

- the variants, at the top: `intent`, `emphasis`, `size`, `shape`, `orientation`;
- `props`: the kit's props (behaviour and state: `checked`, `value`, `disabled`, `pending`), so the `effect/ui/kit`
  JSDoc describes them;
- `on<Event>`: the message an event sends, named after the kit's event (`onPress`, `onToggle`, `onUpdate`), with the
  kit's payload (`({ checked }) => …`);
- `element`: another part's builder to draw on, such as a `Field`'s `field.control(h.input)`;
- `key`: only for the components (`Checkbox`, `Progress`, `PendingButton`, `Field`), when one view draws two.

`Field` is the one exception to "variants at the top": it keeps the kit's `Field` call shape (a headless component
wrapping the kit's, as effect/ui's kit guide does it), so its `orientation` and `required` ride in `props`.

**Variants are data attributes.** A part writes what it is as `data-slot` and its variants as `data-intent`,
`data-emphasis`, `data-size`… (`dataAttrs` in `data.ts`), next to the kit's own state attributes (`data-checked`,
`data-disabled`, `data-invalid`). Each component's stylesheet (`button.css`, `card.css`…) keys on them, so CSS, a test or
devtools can see which variant a part is, and a part reads where it sits from its parent's attributes
(`[data-slot=card] [data-slot=card-title]`) in place of React's context.

**Your classes win.** Pavo's rules sit in `@layer components`, behind `:where()`, so any utility you chain
(`.class('px-2 rounded-full')`) beats them regardless of order, with no `cn` or tailwind-merge. Chain classes on the
builder a view function returns. A component returns a child, not a builder: give it classes through the `element` you
pass (`Checkbox(h, { element: h.button.class('mt-1'), … })`). `Input` is the one with a `className`: its chain lands on
the `<input>`, so the surface around it takes its classes there.

**State lives in components; everything else is a view function.** `PendingButton` owns its Model (it holds the spinner
for at least 800 ms with a keyed `Subscription`, as React's hook does); `Checkbox`, `Progress` and `Field` are the kit's
headless components, styled. The rest are plain view functions: no instance, no `key`.

**Icons** are Tabler nodes as data: `Icon(h, IconX)`. Add the ones an app needs to `icons.ts`.

## Tests

`pnpm test` (vitest + `@effect/vitest`): a `Story` drives `PendingButton`'s hold logic message by message, a `Scene`
checks the Field wiring (label names the control, error shows and clears) and the variants' data attributes, and a
`Play` mounts a `Checkbox` for real (a Scene doesn't run a headless child's `update`).

## Ported

alert, badge, button (+ `ButtonLink`), pending-button, card (static parts), checkbox, empty, field, icon-swap, input,
kbd, progress, separator, skeleton, spinner, status-dot, switch, textarea, toggle.

Differences from React: Skeleton doesn't sync its pulse across mounts; Empty rises in on CSS, not Framer Motion; Card's frame is lifted halfway to white and edged by a hairline, has no `CollapsibleCard`,
and its footer doesn't fold; the Spinner animates with CSS keyframes (effect/ui has no SMIL
tags); Input's surface is a `<label>`, so a click on its padding focuses the input without a mount; an alert's buttons
take `alertActionButton(intent)` instead of context defaults.

## Next

Stateful components (dialog, menu, select, combobox, popover, tooltip, tabs, toast…) map onto `effect/ui/kit`
components and are the next step; the `foldkit` branch's ports have the class translations.
