import { Alert, AlertAction, AlertContent, Button, alertActionButton } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** The button takes the alert's intent, solid, at sm: `alertActionButton(intent)`. */
export default staticExample('AlertWithAction', (h) =>
  h.div
    .class('flex w-full max-w-lg flex-col gap-related')
    .children(
      Alert(h, { intent: 'destructive' }).children(
        AlertContent(h).children(
          h.p.class('font-medium').children('Sync failed'),
          h.p.children('3 documents could not be uploaded.'),
        ),
        AlertAction(h).children(Button(h, alertActionButton('destructive')).children('Try again')),
      ),
      Alert(h).children(
        AlertContent(h).children('4 members joined this week.'),
        AlertAction(h).children(Button(h, alertActionButton()).children('View')),
      ),
    ),
);
