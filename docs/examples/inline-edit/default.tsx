import { IconPencil } from '@tabler/icons-react';
import { useState } from 'react';

import { InlineEdit } from '~/components/ui/inline-edit';

/** A value edited in place: click it, type, Enter keeps it, Escape puts it back. */
export function InlineEditDefault() {
  const [name, setName] = useState('Quarterly report');
  return <InlineEdit aria-label='Document name' value={name} onValueCommitted={setName} icon={<IconPencil />} />;
}
