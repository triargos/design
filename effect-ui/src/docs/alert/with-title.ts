import { Alert, AlertContent } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** Title and body lines sit flush; the title is font-medium and keeps the intent color. */
export default staticExample('AlertWithTitle', (h) =>
  Alert(h, { intent: 'warning' })
    .class('max-w-md')
    .children(
      AlertContent(h).children(
        h.p.class('font-medium').children('Your trial ends on March 31'),
        h.p.children('Add a payment method to keep your projects.'),
      ),
    ),
);
