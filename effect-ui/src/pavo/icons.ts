import type { IconNode } from './icon.ts';

// Tabler outline nodes (MIT, tabler.io/icons), the ones the primitives use. Copy more from `@tabler/icons`.
export const IconCheck: IconNode = [['path', { d: 'M5 12l5 5l10 -10' }]];
export const IconMinus: IconNode = [['path', { d: 'M5 12l14 0' }]];
export const IconX: IconNode = [
  ['path', { d: 'M18 6l-12 12' }],
  ['path', { d: 'M6 6l12 12' }],
];
export const IconPlus: IconNode = [
  ['path', { d: 'M12 5l0 14' }],
  ['path', { d: 'M5 12l14 0' }],
];
export const IconSearch: IconNode = [
  ['path', { d: 'M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0' }],
  ['path', { d: 'M21 21l-6 -6' }],
];
export const IconChevronRight: IconNode = [['path', { d: 'M9 6l6 6l-6 6' }]];
export const IconInfoCircle: IconNode = [
  ['path', { d: 'M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0' }],
  ['path', { d: 'M12 9h.01' }],
  ['path', { d: 'M11 12h1v4h1' }],
];
export const IconCircleCheck: IconNode = [
  ['path', { d: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0' }],
  ['path', { d: 'M9 12l2 2l4 -4' }],
];
export const IconAlertTriangle: IconNode = [
  ['path', { d: 'M12 9v4' }],
  [
    'path',
    {
      d: 'M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0',
    },
  ],
  ['path', { d: 'M12 16h.01' }],
];
export const IconInbox: IconNode = [
  ['path', { d: 'M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12' }],
  ['path', { d: 'M4 13h3l3 3h4l3 -3h3' }],
];
