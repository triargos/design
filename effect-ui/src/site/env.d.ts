declare module 'virtual:react-docs-index' {
  /** A page of the React docs site (`docs/{foundations,components,patterns}/<slug>.tsx`), in its nav order. */
  export interface ReactDocsPage {
    readonly group: 'Foundations' | 'Components' | 'Patterns';
    readonly name: string;
    readonly slug: string;
    /** The page's lead sentence. */
    readonly description: string;
  }
  const pages: ReadonlyArray<ReactDocsPage>;
  export default pages;
}
