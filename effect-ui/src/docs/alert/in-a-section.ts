import { Alert, AlertContent, Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../pavo/index.ts';
import { staticExample } from '../docs.ts';

/** Between cards, one group step apart. */
export default staticExample('AlertInASection', (h) =>
  h.section
    .class('flex w-full max-w-2xl flex-col gap-section')
    .children(
      h.hgroup
        .class('flex flex-col gap-tight px-[calc(var(--spacing-container)+var(--spacing-card-inset)+1px)]')
        .children(
          h.h2.class('text-heading text-balance').children('Billing'),
          h.p.class('text-body text-pretty text-muted-foreground').children('How the workspace pays.'),
        ),
      Alert(h, { intent: 'warning' }).children(
        AlertContent(h).children(
          h.p.class('font-medium').children('Your trial ends on March 31'),
          h.p.children('Add a payment method to keep your projects.'),
        ),
      ),
      Card(h).children(
        CardHeader(h).children(
          CardTitle(h).children('Payment method'),
          CardDescription(h).children('Invoices are charged to this card.'),
        ),
        CardContent(h).children(h.p.class('text-body text-muted-foreground').children('No card on file.')),
      ),
    ),
);
