import type { DocsPage } from '../docs.ts';
import collapsible from './collapsible.ts';
import collapsibleSource from './collapsible.ts?raw';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import destructive from './destructive.ts';
import destructiveSource from './destructive.ts?raw';
import emphasis from './emphasis.ts';
import emphasisSource from './emphasis.ts?raw';
import empty from './empty.ts';
import emptySource from './empty.ts?raw';
import noHeader from './no-header.ts';
import noHeaderSource from './no-header.ts?raw';
import stacked from './stacked.ts';
import stackedSource from './stacked.ts?raw';
import stretched from './stretched.ts';
import stretchedSource from './stretched.ts?raw';
import titledAbove from './titled-above.ts';
import titledAboveSource from './titled-above.ts?raw';
import withActions from './with-actions.ts';
import withActionsSource from './with-actions.ts?raw';
import withDescription from './with-description.ts';
import withDescriptionSource from './with-description.ts?raw';
import withFooter from './with-footer.ts';
import withFooterSource from './with-footer.ts?raw';

export default {
  examples: [
    {
      title: 'Default',
      description:
        'A tinted shell around the content, the header a title band on the tint. Keep descriptions to one sentence; long copy makes the shell read as a gray block.',
      bare: true,
      component: defaultExample,
      source: defaultSource,
    },
    {
      title: 'With description',
      description: 'One sentence under the title.',
      bare: true,
      component: withDescription,
      source: withDescriptionSource,
    },
    {
      title: 'With actions',
      description:
        'Header actions are raised sm / icon-sm buttons; an action and its overflow menu join in a button group. Row actions inside the list stay ghost. Both end on one column. A list goes straight in `CardContent`, no class.',
      bare: true,
      component: withActions,
      source: withActionsSource,
    },
    {
      title: 'Collapsible',
      description:
        'A toggle before the title folds the content and footer away, and closed they unmount. The `CardTitle` names the toggle, or an inline edit as the title, renamed in place. `CollapsibleCard` and `InlineEdit` are not ported yet: drawn here with plain elements.',
      bare: true,
      component: collapsible,
      source: collapsibleSource,
    },
    {
      title: 'No header',
      description: '`CardContent` alone, without a `Card`: a surface of its own, no tint.',
      bare: true,
      component: noHeader,
      source: noHeaderSource,
    },
    {
      title: 'With footer',
      description: '`CardFooter` while the form is dirty; type to show it again.',
      bare: true,
      component: withFooter,
      source: withFooterSource,
    },
    {
      title: 'Titled above',
      description:
        'A `CardHeader` outside the `Card`: a section heading above the shell, on its text edge. A table card takes its title this way, since the column row is its band.',
      bare: true,
      component: titledAbove,
      source: titledAboveSource,
    },
    {
      title: 'Stacked',
      description: 'Peer cards sit one group step apart, in a stack or in columns.',
      bare: true,
      component: stacked,
      source: stackedSource,
    },
    {
      title: 'Destructive',
      description:
        "`intent: 'destructive'` colors the title; the shell stays neutral. The action row stacks below sm, the button full width.",
      bare: true,
      component: destructive,
      source: destructiveSource,
    },
    {
      title: 'Emphasis',
      description:
        "`intent` colors the title (`destructive`, `warning`); `emphasis: 'subtle'` tints the shell in it too. A list goes straight in the content: the card clips its rows to the corners.",
      bare: true,
      component: emphasis,
      source: emphasisSource,
    },
    {
      title: 'Stretched',
      description:
        'Cards in a grid row take its height: the content grows, the header keeps its own. No class on the card.',
      bare: true,
      component: stretched,
      source: stretchedSource,
    },
    {
      title: 'Empty',
      description: "`Empty` with `size: 'sm'` in the content.",
      bare: true,
      component: empty,
      source: emptySource,
    },
  ],
} satisfies DocsPage;
