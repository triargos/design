import { Alert, AlertContent } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

const INTENTS = [
  { intent: 'info', title: 'New fields available', body: 'Members see them after their next sign-in.' },
  { intent: 'success', title: 'Import finished', body: '248 tasks were added to the project.' },
  { intent: 'warning', title: 'Your trial ends on March 31', body: 'Add a payment method to keep your projects.' },
  { intent: 'destructive', title: 'Sync failed', body: '3 documents could not be uploaded.' },
  { intent: 'neutral', title: 'Only admins see this section', body: 'Members cannot open it.' },
] as const;

/** The intent’s subtle fill and its text; no edge, no icon. */
export default staticExample('AlertIntents', (h) =>
  h.div.class('flex w-full max-w-md flex-col gap-related').children(
    INTENTS.map(({ intent, title, body }) =>
      Alert(h, { intent })
        .key(intent)
        .children(AlertContent(h).children(h.p.class('font-medium').children(title), h.p.children(body))),
    ),
  ),
);
