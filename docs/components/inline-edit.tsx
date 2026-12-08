import { InlineEditDefault } from '../examples/inline-edit/default';
import { InlineEditInARow } from '../examples/inline-edit/in-a-row';
import { Code, ExampleSection, FoundationPage } from '../kit/blocks';
import { defineDocs } from '../kit/docs';

export default defineDocs({
  title: 'Inline Edit',
  description: 'A value the user edits in place.',
  group: 'Components',
  Page: () => (
    <FoundationPage
      title='Inline Edit'
      description='A value the user edits in place: a ghost button that turns into a bare field on click. Enter or leaving commits, Escape puts the value back. Where it sits lays it out.'>
      <ExampleSection
        title='Default'
        description={
          <>
            <Code>icon</Code> follows the value at rest, muted at <Code>icon-sm</Code>.
          </>
        }>
        <InlineEditDefault />
      </ExampleSection>
      <ExampleSection
        title='In a row'
        description={
          <>
            In an <Code>ItemContent</Code> it overhangs the row’s line, so the row keeps a text line’s height. As a{' '}
            <Code>CardHeader</Code>’s title, see Card → Collapsible.
          </>
        }
        bare>
        <InlineEditInARow />
      </ExampleSection>
    </FoundationPage>
  ),
});
