import { Alert, AlertContent } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** Info, body only. */
export default staticExample('AlertDefault', (h) =>
  Alert(h).class('max-w-md').children(AlertContent(h).children('Members see the new fields after their next sign-in.')),
);
