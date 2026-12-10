import type { DocsPage } from '../docs.ts';
import asLink from './as-link.ts';
import asLinkSource from './as-link.ts?raw';
import categories from './categories.ts';
import categoriesSource from './categories.ts?raw';
import dataColor from './data-color.ts';
import dataColorSource from './data-color.ts?raw';
import defaultExample from './default.ts';
import defaultSource from './default.ts?raw';
import intentAndEmphasis from './intent-and-emphasis.ts';
import intentAndEmphasisSource from './intent-and-emphasis.ts?raw';
import shapes from './shapes.ts';
import shapesSource from './shapes.ts?raw';
import sizes from './sizes.ts';
import sizesSource from './sizes.ts?raw';
import status from './status.ts';
import statusSource from './status.ts?raw';
import withCount from './with-count.ts';
import withCountSource from './with-count.ts?raw';
import withIcon from './with-icon.ts';
import withIconSource from './with-icon.ts?raw';

export default {
  tile: 'Intent and emphasis',
  examples: [
    { title: 'Default', component: defaultExample, source: defaultSource },
    {
      title: 'Intent and emphasis',
      description: 'An intent at subtle (the default); solid when it needs action, outline in dense lists.',
      component: intentAndEmphasis,
      source: intentAndEmphasisSource,
    },
    { title: 'Status', description: 'One intent per state.', component: status, source: statusSource },
    {
      title: 'Data color',
      description:
        'A color the workspace picked (a label, a category) is data, not an intent: pass it as `color` instead of `intent`. Every emphasis paints from it, in both modes.',
      component: dataColor,
      source: dataColorSource,
    },
    {
      title: 'Categories',
      description: 'Without a picked color, take the categories in order.',
      component: categories,
      source: categoriesSource,
    },
    {
      title: 'Sizes',
      description: '24px; `sm` (20px) for a count in a dense row.',
      component: sizes,
      source: sizesSource,
    },
    {
      title: 'Shapes',
      description: 'Rounded for a state; pill for a count or a filter chip.',
      component: shapes,
      source: shapesSource,
    },
    { title: 'With icon', component: withIcon, source: withIconSource },
    { title: 'With count', component: withCount, source: withCountSource },
    {
      title: 'As link',
      description: '`BadgeLink` draws a link as a badge; a link badge gets a hover fill and a focus ring.',
      component: asLink,
      source: asLinkSource,
    },
  ],
} satisfies DocsPage;
