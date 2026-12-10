/**
 * A part's variants as data attributes: `{ intent: 'primary', static: true }` → `data-intent="primary" data-static=""`.
 * `false` and `undefined` leave the attribute out. Pavo's stylesheets key on these, and so can an app's CSS or a test.
 */
export const dataAttrs = (
  variants: Readonly<Record<string, string | number | boolean | undefined>>,
): Record<string, string | undefined> =>
  Object.fromEntries(
    Object.entries(variants).map(([name, value]) => [
      `data-${name}`,
      value === true ? '' : value === false || value === undefined ? undefined : String(value),
    ]),
  );
