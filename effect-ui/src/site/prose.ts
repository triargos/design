import type { Html } from 'effect/ui/html';

/** A description with `code` in backticks: the code reads in the foreground color, as the docs' `Code` does. */
export const prose = <M>(h: Html.H<M>, text: string) =>
  text.split('`').map((part, index) => (index % 2 === 1 ? h.span.class('text-foreground').children(part) : part));
