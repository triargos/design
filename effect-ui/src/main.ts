import { Effect, Layer } from 'effect';
import { BrowserHost } from 'effect/ui/html';

import { DEFAULT_BRANDING_THEME } from '../../src/lib/theme/branding.ts';
import { brandingThemeCss } from '../../src/lib/theme/branding-theme.ts';
import { Showcase } from './showcase.ts';

// The branded colors, as the React site renders them (`site/customize.tsx`).
const branding = document.createElement('style');
branding.dataset.branding = '';
branding.textContent = brandingThemeCss(DEFAULT_BRANDING_THEME);
document.head.append(branding);

BrowserHost.mount(Showcase, {}, document.getElementById('app')!).pipe(Layer.launch, Effect.runFork);
