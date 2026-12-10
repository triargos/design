# Pavo on effect/ui

Pavo's primitives as [`effect/ui`](https://effect.website) view functions (`effect@4.2.1`), styled with the React kit's
classes and tokens. Replaces the Foldkit experiment (branch `foldkit`): effect/ui is where Foldkit's model went, and its
kit (`effect/ui/kit`) brings the headless parts.

```sh
pnpm install              # at the repo root
cd effect-ui && pnpm dev  # the showcase, http://localhost:5173 (?theme=dark, ?page=settings for a page of cards)
pnpm typecheck
```

## Use in an app

- Stylesheet: import `src/styles.css`, or copy its imports: `tailwindcss`, `tw-animate-css`, the kit's `tailwind.css`
  and `inter.css`, an `@source` for these modules, and the Spinner keyframes. Render the branded colors once with
  `brandingThemeCss(theme)` into a `<style>` (`src/main.ts`).
- `tsconfig`: effect/ui needs `strict` and `exactOptionalPropertyTypes`.
- Shared with the React kit, imported, not copied: `cn` (`src/lib/utils.ts`), `intentVariants`, the theme generator.

## Shape of a component

Each component is the kit's own call, styled. Pavo adds its style options (`intent`, `emphasis`, `size`); everything
else is the kit's, so the `effect/ui/kit` JSDoc describes it.

```ts
Button(h, { intent: 'primary', onPress: Message.ClickedSave() }).children('Save');
Toggle(h, { props: { pressed: model.bold }, onToggle: ({ pressed }) => Message.ToggledBold({ pressed }) }).children(
  'Bold',
);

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
});
```

- **Kit-shaped.** `props` is the kit's props type (`SwitchProps`, `ToggleProps`, `InputProps`, `CheckboxProps`,
  `ProgressProps`), events have the kit's payloads (`onToggle: ({ checked }) => …`, `onUpdate: ({ value }) => …`,
  Checkbox's `onEmit: { Toggled }`). A styled component is the kit's minus `view`.
- **`element` stacks parts.** Every control takes the element to draw on, so a `Field`'s `field.control(h.input)` gives
  it its id, `aria-invalid` and `aria-describedby`; later, a tooltip or popover trigger can be a `Button` the same way.
- **Field is the kit's headless `Field`** with Pavo's styles layered on its parts with `p.part`. It generates the ids,
  points the label at the control, and writes `data-invalid` / `data-disabled` / `data-touched` / `data-focused`, which
  the styles read. `required` puts the label's asterisk in CSS (`content: '*' / ''`, silent to screen readers).
- **CSS instead of context.** A part reads where it sits from its parent's data attributes: card parts restyle inside a
  `data-slot=card` (`in-data-[slot=card]:`), empty parts follow the root's `data-size` (`group-data-[size=sm]/empty:`).
  No `inCard` or `size` threading.
- **Real components where there is state.** `PendingButton` owns its Model: it holds the spinner for at least 800 ms
  with a keyed `Subscription`, as React's hook does. Its label is the `label` slot; a press comes back as `Pressed`.
- **Returns the builder.** Chain children, attributes and handlers on the result. Where the root is a wrapper
  (`Input`'s surface, `CardHeader`'s title column), the chain lands on the inner element through `forward`. `.class()`
  appends without merging; `className` (where offered) merges with `cn`.
- **Icons** are Tabler nodes as data: `Icon(h, IconX)`. Add the ones an app needs to `icons.ts`.

## Tests

`pnpm test` (vitest + `@effect/vitest`): a `Story` drives `PendingButton`'s hold logic message by message, a `Scene`
checks the Field wiring (label names the control, error shows and clears), and a `Play` mounts a `Checkbox` for real
(a Scene doesn't run a headless child's `update`).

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
