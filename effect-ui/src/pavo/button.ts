import { cva } from 'class-variance-authority';
import type { Html } from 'effect/ui/html';
import { Button as KitButton, type ButtonElement, type ButtonProps } from 'effect/ui/kit';

import { cn } from './cn.ts';
import { type Emphasis, type Intent, intentVariants } from './intent.ts';

const buttonShape = cva(
  [
    'hit-area relative inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-border text-control font-medium whitespace-nowrap outline-none select-none',
    'transition-[background-color,border-color,color,box-shadow,opacity,transform,scale,--tw-gradient-from]',
    'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/24',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-icon",
    'disabled:pointer-events-none disabled:text-disabled-foreground',
  ],
  {
    variants: {
      emphasis: {
        solid: [
          'border-[color-mix(in_oklch,var(--intent-solid),black_10%)] bg-clip-padding bg-linear-to-b from-[color-mix(in_oklch,var(--intent-solid),white_6%)] to-(--intent-solid) shadow-solid active:shadow-solid-pressed',
          'disabled:border-transparent disabled:bg-disabled disabled:bg-clip-border disabled:bg-none disabled:shadow-none',
        ],
        subtle: 'disabled:bg-disabled',
        outline: 'border-(--intent-border) inset-ring-0 disabled:border-border',
        ghost: '',
        raised: [
          'border-(--edge) bg-clip-border shadow-raised-drop',
          'hover:border-(--edge-hover) hover:shadow-raised-drop-hover aria-expanded:border-(--edge-hover) aria-expanded:shadow-raised-drop-hover',
          'disabled:border-border disabled:bg-transparent disabled:shadow-none',
        ],
      },
      size: {
        default:
          'h-control gap-icon-gap rounded-control px-4 has-data-[icon=inline-end]:pr-[calc(var(--space-4)-2px)] has-data-[icon=inline-start]:pl-[calc(var(--space-4)-2px)]',
        xs: "h-control-xs gap-tight rounded-control-sm px-2 text-caption has-data-[icon=inline-end]:pr-[calc(var(--space-2)-2px)] has-data-[icon=inline-start]:pl-[calc(var(--space-2)-2px)] [&_svg:not([class*='size-'])]:size-icon-xs",
        sm: 'h-control-sm gap-icon-gap rounded-control px-3 has-data-[icon=inline-end]:pr-[calc(var(--space-3)-2px)] has-data-[icon=inline-start]:pl-[calc(var(--space-3)-2px)]',
        lg: 'h-control-lg gap-icon-gap rounded-control-lg px-4 has-data-[icon=inline-end]:pr-[calc(var(--space-4)-2px)] has-data-[icon=inline-start]:pl-[calc(var(--space-4)-2px)]',
        'icon-sm': 'size-control-sm rounded-control',
        icon: 'size-control rounded-control',
        'icon-lg': 'size-control-lg rounded-control-lg',
      },
      static: {
        false: 'active:not-aria-[haspopup]:scale-[0.96] motion-reduce:active:not-aria-[haspopup]:scale-100',
        true: '',
      },
    },
    defaultVariants: { size: 'default', static: false },
  },
);

export type ButtonSize = 'default' | 'xs' | 'sm' | 'lg' | 'icon-sm' | 'icon' | 'icon-lg';

export type ButtonStyle = {
  readonly intent?: Intent | undefined;
  readonly emphasis?: Emphasis | undefined;
  readonly size?: ButtonSize | undefined;
  /** No scale on press. */
  readonly static?: boolean | undefined;
  readonly className?: string | undefined;
};

/**
 * The button classes, for an element that must stay itself (a link, a toolbar part). `emphasis` defaults to `raised`
 * for `neutral` and to `solid` for every other intent.
 */
export const buttonVariants = ({
  intent = 'neutral',
  emphasis,
  size,
  static: isStatic,
  className,
}: ButtonStyle = {}): string => {
  const resolved = emphasis ?? (intent === 'neutral' ? 'raised' : 'solid');
  return cn(
    intentVariants({ intent, emphasis: resolved, interactive: true }),
    buttonShape({ emphasis: resolved, size, static: isStatic }),
    intent === 'neutral' &&
      resolved === 'ghost' &&
      'text-current hover:text-foreground aria-expanded:text-foreground aria-pressed:not-disabled:text-foreground',
    className,
  );
};

export type ButtonOptions<M, R = never> = ButtonStyle & {
  /** The kit's props: `disabled`, `focusableWhenDisabled`, `type` (`"button"` by default). */
  readonly props?: ButtonProps | undefined;
  /** The message a press sends. Leave it out to handle `click` yourself, or for a submit button. */
  readonly onPress?: NoInfer<M> | undefined;
  /** Another part's `h.button` to draw the button on, such as a tooltip or popover trigger. */
  readonly element?: ButtonElement<M, R> | undefined;
};

/**
 * The kit's `Button`, styled: call it as the kit's, plus Pavo's `intent`, `emphasis`, `size` and `static`, then chain
 * the label: `Button(h, { intent: 'primary', onPress: Message.ClickedSave() }).children('Save')`.
 */
export const Button = <M, R = never>(h: Html.H<M>, options: ButtonOptions<M, R> = {}) => {
  const size = options.size ?? 'default';
  return KitButton(h, {
    element: (options.element ?? (h.button as ButtonElement<M, R>))
      .attrs({ 'data-slot': 'button', 'data-size': size })
      .class(buttonVariants({ ...options, size })),
    props: options.props,
    onPress: options.onPress,
  });
};

/** A link that looks like a button: stays an `<a>` for assistive tech. */
export const ButtonLink = <M>(h: Html.H<M>, options: ButtonStyle & { readonly href: string }) => {
  const size = options.size ?? 'default';
  return h.a
    .attrs({ href: options.href, 'data-slot': 'button', 'data-size': size })
    .class(buttonVariants({ ...options, size }));
};
