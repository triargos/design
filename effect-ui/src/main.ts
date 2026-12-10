import { Effect, Layer } from 'effect';
import { Router } from 'effect/ui';
import { BrowserHost, BrowserRouter } from 'effect/ui/html';

import { DEFAULT_BRANDING_THEME } from '../../src/lib/theme/branding.ts';
import { brandingThemeCss } from '../../src/lib/theme/branding-theme.ts';
import { App } from './site/app.ts';
import { SiteRoute } from './site/routes.ts';
import { readThemePreference } from './site/theme.ts';

// The branded colors, as the React site renders them (`site/customize.tsx`).
const branding = document.createElement('style');
branding.dataset.branding = '';
branding.textContent = brandingThemeCss(DEFAULT_BRANDING_THEME);
document.head.append(branding);

const Main = BrowserHost.mount(
  App,
  Router.props(SiteRoute).pipe(Effect.map(({ route }) => ({ route, theme: readThemePreference() }))),
  document.getElementById('app')!,
).pipe(Layer.provide(BrowserRouter.layer({ routes: SiteRoute })));

Layer.launch(Main).pipe(Effect.runFork);
