import { Effect, Layer } from 'effect';
import { BrowserHost } from 'effect/ui/html';

import { DEFAULT_BRANDING_THEME } from '../../src/lib/theme/branding.ts';
import { brandingThemeCss } from '../../src/lib/theme/branding-theme.ts';
import { SettingsPage } from './settings-page.ts';
import { Showcase } from './showcase.ts';

// The branded colors, as the React site renders them (`site/customize.tsx`).
const branding = document.createElement('style');
branding.dataset.branding = '';
branding.textContent = brandingThemeCss(DEFAULT_BRANDING_THEME);
document.head.append(branding);

// `?page=settings` shows a whole page of cards instead of the component gallery.
const root = document.getElementById('app')!;
const host =
  new URLSearchParams(location.search).get('page') === 'settings'
    ? BrowserHost.mount(SettingsPage, {}, root)
    : BrowserHost.mount(Showcase, {}, root);

host.pipe(Layer.launch, Effect.runFork);
