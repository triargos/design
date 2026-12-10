import { Effect, Schema } from 'effect';
import { Command } from 'effect/ui';

/** As the React site (`site/theme.ts`): `localStorage.theme`, left out for `system`; `.dark` on `<html>`. */
export const ThemePreference = Schema.Literals(['system', 'light', 'dark']);
export type ThemePreference = typeof ThemePreference.Type;

const KEY = 'theme';

export const readThemePreference = (): ThemePreference => {
  const stored = window.localStorage.getItem(KEY);
  return stored === 'light' || stored === 'dark' ? stored : 'system';
};

const applyTheme = (preference: ThemePreference) => {
  const dark =
    preference === 'dark' ||
    (preference === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const root = document.documentElement;
  if (root.classList.contains('dark') === dark) return;
  // Every color transition would fire at once and smear the switch: off for the swap, back on the next frame.
  const freeze = document.createElement('style');
  freeze.textContent = '*,*::before,*::after{transition:none!important}';
  document.head.append(freeze);
  root.classList.toggle('dark', dark);
  root.style.colorScheme = dark ? 'dark' : 'light';
  void window.getComputedStyle(root).opacity;
  requestAnimationFrame(() => freeze.remove());
};

/** Stores the preference and swaps the mode. */
export class SetTheme extends Command.Service<SetTheme>()('site/SetTheme', {
  args: { theme: ThemePreference },
}) {
  static readonly layer = this.toLayer(
    Effect.succeed(({ theme }: { readonly theme: ThemePreference }) =>
      Effect.sync(() => {
        if (theme === 'system') window.localStorage.removeItem(KEY);
        else window.localStorage.setItem(KEY, theme);
        applyTheme(theme);
      }),
    ),
  );
}

/** Copies text to the clipboard. */
export class CopyText extends Command.Service<CopyText>()('site/CopyText', {
  args: { text: Schema.String },
}) {
  static readonly layer = this.toLayer(
    Effect.succeed(({ text }: { readonly text: string }) =>
      Effect.promise(() => navigator.clipboard.writeText(text)).pipe(Effect.ignore),
    ),
  );
}
