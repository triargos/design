import { cva } from 'class-variance-authority';
import type { View } from 'effect/ui';
import type { Html } from 'effect/ui/html';
import { Button as KitButton } from 'effect/ui/kit';

import { cn } from './cn.ts';
import { type Emphasis, type Intent, intentVariants } from './intent.ts';
import { Spinner } from './spinner.ts';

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

const SPINNER_SIZE: Record<ButtonSize, string> = {
  xs: 'size-icon-xs',
  sm: 'size-icon',
  'icon-sm': 'size-icon',
  default: 'size-icon',
  icon: 'size-icon',
  lg: 'size-icon-lg',
  'icon-lg': 'size-icon-lg',
};

/**
 * The label and the spinner roll through the button's box: pending, the label leaves through the top while the spinner
 * comes in from the bottom. CSS transitions, so a quick toggle reverses from where it is.
 */
const PendingSwap = <M, C extends View.Children<M>>(h: Html.H<M>, pending: boolean, size: ButtonSize, label: C) => [
  h.span.class('inline-flex gap-[inherit] self-stretch overflow-y-clip').children(
    h.span
      .attr('data-slot', 'button-label')
      .class(
        'inline-flex items-center justify-center gap-[inherit] transition-[translate,opacity] duration-move ease-enter',
        pending && '-translate-y-full opacity-0 motion-reduce:translate-y-0',
      )
      .children(label),
  ),
  h.span
    .class('pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]')
    .children(
      h.span
        .class(
          'absolute inset-0 flex items-center justify-center transition-[translate,opacity,visibility] duration-move ease-enter',
          !pending && 'invisible translate-y-full opacity-0 motion-reduce:translate-y-0',
        )
        .children(Spinner(h, { className: SPINNER_SIZE[size] })),
    ),
];

export type ButtonOptions<M> = ButtonStyle & {
  /** The message a press sends. Leave it out to handle `click` yourself, or for a submit button. */
  readonly onPress?: NoInfer<M> | undefined;
  readonly disabled?: boolean | undefined;
  readonly focusableWhenDisabled?: boolean | undefined;
  readonly type?: 'button' | 'submit' | 'reset' | undefined;
};

/**
 * A native `type="button"` (unless `type` says otherwise), on the kit's `Button`. Chain the label:
 * `Button(h, { intent: 'primary', onPress: Message.ClickedSave() }).children('Save')`.
 *
 * For a button that goes pending, use `PendingButton`: it wraps the label so it can roll the spinner in.
 */
export const Button = <M>(h: Html.H<M>, options: ButtonOptions<M> = {}) => {
  const size = options.size ?? 'default';
  return KitButton(h, {
    props: {
      disabled: options.disabled,
      focusableWhenDisabled: options.focusableWhenDisabled,
      type: options.type,
    },
    onPress: options.onPress,
  })
    .attrs({ 'data-slot': 'button', 'data-size': size })
    .class(buttonVariants({ ...options, size }));
};

/**
 * A `Button` that can go pending: the label rolls out and a spinner rolls in, `aria-busy` is set, and the button stays
 * focusable but takes no press (`aria-disabled`, so the `disabled:` styles do not replace the spinner). The label goes
 * in `children`, not chained. The React kit holds pending for at least 800 ms; here the Model decides how long.
 */
export const PendingButton = <M, const C extends View.Children<M>>(
  h: Html.H<M>,
  options: ButtonOptions<M> & { readonly pending: boolean; readonly children: C },
) => {
  const size = options.size ?? 'default';
  const { pending } = options;
  return KitButton(h, {
    props: {
      disabled: options.disabled === true || pending,
      focusableWhenDisabled: pending || options.focusableWhenDisabled,
      type: options.type,
    },
    onPress: options.onPress,
  })
    .attrs({ 'data-slot': 'button', 'data-size': size, 'aria-busy': pending ? 'true' : undefined })
    .class(buttonVariants({ ...options, size }))
    .children(PendingSwap(h, pending, size, options.children));
};

/** A link that looks like a button: stays an `<a>` for assistive tech. */
export const ButtonLink = <M>(h: Html.H<M>, options: ButtonStyle & { readonly href: string }) => {
  const size = options.size ?? 'default';
  return h.a
    .attrs({ href: options.href, 'data-slot': 'button', 'data-size': size })
    .class(buttonVariants({ ...options, size }));
};
