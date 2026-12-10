import type { DocsPage } from './docs.ts';

// Every `<slug>/page.ts` default-exports its `DocsPage`; the folder name is the React docs page's slug.
const modules = import.meta.glob<{ readonly default: DocsPage }>('./*/page.ts', { eager: true });

/** The ported pages, by slug. A slug left out shows in the sidebar greyed, linking to the React docs. */
export const docsPages: Readonly<Record<string, DocsPage>> = Object.fromEntries(
  Object.entries(modules).map(([path, module]) => [path.split('/')[1]!, module.default]),
);
