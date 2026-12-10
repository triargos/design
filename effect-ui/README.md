# Pavo on effect/ui

Pavo's primitives as [`effect/ui`](https://effect.website) view functions (`effect@4.2.1`), styled with the React kit's
classes and tokens. Replaces the Foldkit experiment (branch `foldkit`): effect/ui is where Foldkit's model went, and its
kit (`effect/ui/kit`) brings the headless parts.

```sh
pnpm install              # at the repo root
cd effect-ui && pnpm dev  # the showcase, http://localhost:5173 (?theme=dark)
pnpm typecheck
```

## Use in an app

- Stylesheet: import `src/styles.css`, or copy its imports: `tailwindcss`, `tw-animate-css`, the kit's `tailwind.css`
  and `inter.css`, an `@source` for these modules, and the Spinner keyframes. Render the branded colors once with
  `brandingThemeCss(theme)` into a `<style>` (`src/main.ts`).
- `tsconfig`: effect/ui needs `strict` and `exactOptionalPropertyTypes`.
- Shared with the React kit, imported, not copied: `cn` (`src/lib/utils.ts`), `intentVariants`, the theme generator.

## Shape of a component

Every component is a view function `Name(h, options)`, named as in the React kit, `h` typed `Html.H<M>` so any
component's view can call it.

```ts
Button(h, { intent: 'primary', onPress: Message.ClickedSave() }).children(
  Icon(h, IconPlus, { inline: 'inline-start' }),
  'Save',
);
Input(h, { value: model.name, onUpdate: (name) => Message.UpdatedName({ name }) }).attrs({
  id: 'name',
  placeholder: 'Ada',
});
Switch(h, { checked: model.notify, onToggle: (checked) => Message.ToggledNotify({ checked }) }).attr(
  'aria-label',
  'Notify',
);
```

- **Returns the builder.** Chain children, attributes and handlers on the result. Where the React root is a wrapper
  (`Input`'s surface, `CardHeader`'s title column), the chain lands on the inner element through `forward`, as in JSX.
- **Props become options.** React's `className` is `className`, merged with `cn` (tailwind-merge). `.class(...)` on the
  result appends without merging: use it only for classes that don't conflict.
- **No context.** What React reads from context is an option: `inCard` on card parts (default `true`), `size` on
  empty parts, `alertActionButton(intent)` for an alert's buttons.
- **State lives in the caller's Model.** Controlled values come in (`value`, `checked`, `pressed`, `pending`) and
  changes go out as the caller's messages (`onUpdate`, `onToggle`, `onPress`).
- **Kit-backed.** Button, Input, Switch, Toggle, Separator are kit view functions; Checkbox and Progress are kit
  headless components, so two of them in one view each need a `key`. They bring the ARIA and `data-*` state
  (`data-checked`, `data-disabled`, `data-pressed`); the classes use those (`data-checked:` for Base UI's `data-checked`).
- **Icons** are Tabler nodes as data: `Icon(h, IconX)`. Add the ones an app needs to `icons.ts`.

## Ported

alert, badge, button (+ `PendingButton`, `ButtonLink`), card (static parts), checkbox, empty, field (layout parts),
icon-swap, input, kbd, progress, separator, skeleton, spinner, status-dot, switch, textarea, toggle.

Differences from React: `PendingButton` doesn't hold pending for 800 ms (the Model decides); Skeleton doesn't sync its
pulse across mounts; Empty rises in on CSS, not Framer Motion; Card has no `CollapsibleCard` and its footer doesn't fold;
the Spinner animates with CSS keyframes (effect/ui has no SMIL tags); Input's surface is a `<label>`, so a click on its
padding focuses the input without a mount.

## Next

Stateful components (dialog, menu, select, combobox, popover, tooltip, tabs, toast…) map onto `effect/ui/kit`
components and are the next step; the `foldkit` branch's ports have the class translations.
