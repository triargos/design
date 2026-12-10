import type { Html } from 'effect/ui/html';
import { Separator as KitSeparator, type SeparatorElement, type SeparatorProps } from 'effect/ui/kit';

const separatorClass =
  'shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch';

/** The kit's `Separator`, styled. Chain classes on the result. */
export const Separator = <M, R = never>(
  h: Html.H<M>,
  options: { readonly props?: SeparatorProps | undefined; readonly element?: SeparatorElement<M, R> | undefined } = {},
) =>
  KitSeparator(h, {
    element: (options.element ?? (h.div as SeparatorElement<M, R>))
      .attr('data-slot', 'separator')
      .class(separatorClass),
    props: options.props,
  });
