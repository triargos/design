export {
  EMPHASES,
  INTENTS,
  intentVariants,
  type Emphasis,
  type Intent,
} from '../../../src/components/ui/intent-variants.ts';

/** The inline style that carries a color from data to `intent: 'data'` (any CSS color, `var(--category-3)`). */
export const dataColorStyle = (color: string): Record<string, string> => ({ '--data-color': color });
