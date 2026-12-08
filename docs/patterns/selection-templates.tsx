import { SelectionTemplatesDefault } from '../examples/patterns/selection-templates/default';
import { ExampleSection, FoundationPage } from '../kit/blocks';
import { defineDocs } from '../kit/docs';

export default defineDocs({
  title: 'Selection Templates',
  description: 'A copy of the Elternportal selection templates, to tune the parts in place.',
  group: 'Patterns',
  Page: () => (
    <FoundationPage
      title='Selection Templates'
      description='A copy of the Elternportal selection templates: collapsible cards, the name as a ghost button, values as ghost fields in sortable columns.'>
      <ExampleSection title='Default' bare>
        <SelectionTemplatesDefault />
      </ExampleSection>
    </FoundationPage>
  ),
});
