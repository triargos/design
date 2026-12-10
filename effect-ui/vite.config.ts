import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import { defineConfig, parseAst, type Plugin } from 'vite';

const docsDir = fileURLToPath(new URL('../docs', import.meta.url));

// The React docs site's nav, mirrored: Foundations in reading order, then Components and Patterns A–Z.
const GROUPS = ['foundations', 'components', 'patterns'] as const;
const FOUNDATIONS = [
  'Color',
  'Typography',
  'Spacing',
  'Surfaces',
  'Shape',
  'Sizing',
  'Loading',
  'Interaction',
  'Motion',
];

interface ValueNode {
  readonly type?: string;
  readonly value?: unknown;
  readonly quasis?: ReadonlyArray<{ readonly value?: { readonly cooked?: string } }>;
}

interface ObjectNode {
  readonly properties?: ReadonlyArray<{ readonly key?: { readonly name?: string }; readonly value?: ValueNode }>;
}

const text = (node: ValueNode | undefined) =>
  typeof node?.value === 'string'
    ? node.value
    : node?.type === 'TemplateLiteral'
      ? (node.quasis ?? []).map((quasi) => quasi.value?.cooked ?? '').join('')
      : undefined;

/** The `description` a page passes to `<FoundationPage>`: the docs site leads with it, over `defineDocs`'s. */
const pageDescription = (node: unknown): string | undefined => {
  if (Array.isArray(node)) {
    for (const child of node) {
      const found = pageDescription(child);
      if (found !== undefined) return found;
    }
    return undefined;
  }
  if (typeof node !== 'object' || node === null) return undefined;
  const element = node as {
    type?: string;
    name?: { name?: string };
    attributes?: ReadonlyArray<{ name?: { name?: string }; value?: ValueNode }>;
  };
  if (element.type === 'JSXOpeningElement' && element.name?.name === 'FoundationPage') {
    const found = text(element.attributes?.find((attribute) => attribute.name?.name === 'description')?.value);
    if (found !== undefined) return found;
  }
  return pageDescription(Object.values(node));
};

/** `title`, `group` and `description` of a React docs module's `export default defineDocs({ … })`. */
const docsHeader = (path: string) => {
  const ast = parseAst(readFileSync(path, 'utf8'), { lang: 'tsx' });
  const exported = ast.body.find((node) => node.type === 'ExportDefaultDeclaration');
  const options = (exported as { declaration?: { arguments?: ReadonlyArray<ObjectNode> } } | undefined)?.declaration
    ?.arguments?.[0];
  const field = (name: string) => text(options?.properties?.find((property) => property.key?.name === name)?.value);
  const [title, group] = [field('title'), field('group')];
  const description = pageDescription(ast) ?? field('description');
  if (title === undefined || group === undefined) {
    throw new Error(`${path}: expected \`export default defineDocs({ title, group, … })\``);
  }
  // The docs site shows a component's lead sentence; the rest is spec.
  const lead = /^.+?[.!?](?=\s|$)/.exec(description ?? '')?.[0] ?? description ?? '';
  return { title, group, description: lead };
};

/** `virtual:react-docs-index`: every page of the React docs site, in its nav order. */
const reactDocsIndex = (): Plugin => {
  const id = 'virtual:react-docs-index';
  return {
    name: 'react-docs-index',
    resolveId: (source) => (source === id ? '\0' + id : undefined),
    load(resolved) {
      if (resolved !== '\0' + id) return;
      const pages = GROUPS.flatMap((folder) =>
        readdirSync(`${docsDir}/${folder}`)
          .filter((file) => file.endsWith('.tsx'))
          .map((file) => {
            const path = `${docsDir}/${folder}/${file}`;
            this.addWatchFile(path);
            const { title, group, description } = docsHeader(path);
            return { group, name: title, slug: file.replace('.tsx', ''), description };
          })
          .sort((a, b) =>
            folder === 'foundations'
              ? FOUNDATIONS.indexOf(a.name) - FOUNDATIONS.indexOf(b.name)
              : a.name.localeCompare(b.name, 'en'),
          ),
      );
      return `export default ${JSON.stringify(pages)};`;
    },
  };
};

export default defineConfig({
  plugins: [tailwindcss(), reactDocsIndex()],
  publicDir: '../public',
  server: { fs: { allow: ['..'] } },
});
