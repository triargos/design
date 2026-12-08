import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { cva } from 'class-variance-authority';
import * as React from 'react';

import { type Emphasis, type Intent, intentVariants } from '~/components/ui/intent-variants';
import { Spinner } from '~/components/ui/spinner';

import { useAccessibleNameCheck } from '~/hooks/use-accessible-name-check';
import { cn } from '~/lib/utils';

/**
 * An `intent` (what the action means) at an `emphasis` (how much it weighs); `emphasis` defaults to `raised` for
 * `neutral` and to `solid` for every other intent. Which one to pick: DESIGN.md, Components › Button.
 */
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
        // A near-flat fill (6% lighter at the top), a 1px inset highlight along the top edge and a 10% darker edge,
        // lifted by a small drop in its own color (`shadow-solid`), as coss's primary; pressed, the drop goes. Hover
        // darkens the fill (`intentVariants`). The fill stops at the edge; disabled has no edge, so its fill takes the
        // whole box.
        solid: [
          'border-[color-mix(in_oklch,var(--intent-solid),black_10%)] bg-clip-padding bg-linear-to-b from-[color-mix(in_oklch,var(--intent-solid),white_6%)] to-(--intent-solid) shadow-solid active:shadow-solid-pressed',
          'disabled:border-transparent disabled:bg-disabled disabled:bg-clip-border disabled:bg-none disabled:shadow-none',
        ],
        subtle: 'disabled:bg-disabled',
        // The edge is the border, not `intentVariants`' inset ring: an inset ring paints inside the border, 2px short.
        outline: 'border-(--intent-border) inset-ring-0 disabled:border-border',
        ghost: '',
        // The `--edge` is the border, inside the box, as on a field: the raised ring would sit outside it and draw the
        // button 2px taller than the others. The fill runs under the edge, so the edge darkens the button's own fill: on a
        // saturated surface an edge over the surface would vanish and leave the fill 2px short.
        // `shadow-raised-drop` is the raised drop without the ring.
        raised: [
          'border-(--edge) bg-clip-border shadow-raised-drop',
          'hover:border-(--edge-hover) hover:shadow-raised-drop-hover aria-expanded:border-(--edge-hover) aria-expanded:shadow-raised-drop-hover',
          'disabled:border-border disabled:bg-transparent disabled:shadow-none',
        ],
      },
      // Heights `control-xs` / `control-sm` / `control` / `control-lg`; the default is a field's height. The radius follows
      // the height (`rounded-control*`). Padding: 16 (12 at `sm`, 8 at `xs`), 2px
      // less on the icon side (an icon reads lighter than text). On touch, `hit-area` grows the target to 44px. Focus:
      // the fields' soft 24% ring.
      size: {
        default:
          'h-control gap-icon-gap rounded-control px-4 has-data-[icon=inline-end]:pr-[calc(var(--space-4)-2px)] has-data-[icon=inline-start]:pl-[calc(var(--space-4)-2px)]',
        xs: "h-control-xs gap-tight rounded-control-sm px-2 text-caption has-data-[icon=inline-end]:pr-[calc(var(--space-2)-2px)] has-data-[icon=inline-start]:pl-[calc(var(--space-2)-2px)] [&_svg:not([class*='size-'])]:size-icon-xs",
        // `sm` is shorter and tighter, not quieter: the label stays `control` (14px) and the icon `icon`, as at the default
        // size; only `xs` drops to caption.
        sm: 'h-control-sm gap-icon-gap rounded-control px-3 has-data-[icon=inline-end]:pr-[calc(var(--space-3)-2px)] has-data-[icon=inline-start]:pl-[calc(var(--space-3)-2px)]',
        lg: 'h-control-lg gap-icon-gap rounded-control-lg px-4 has-data-[icon=inline-end]:pr-[calc(var(--space-4)-2px)] has-data-[icon=inline-start]:pl-[calc(var(--space-4)-2px)]',
        // Icon-only sizes match the text sizes, so a row of both lines up.
        'icon-sm': 'size-control-sm rounded-control',
        icon: 'size-control rounded-control',
        'icon-lg': 'size-control-lg rounded-control-lg',
      },
      /** Scales to 96% on press, except a menu trigger. `static` keeps it still, where the motion would distract. */
      static: {
        false: 'active:not-aria-[haspopup]:scale-[0.96] motion-reduce:active:not-aria-[haspopup]:scale-100',
        true: '',
      },
    },
    defaultVariants: { size: 'default', static: false },
  },
);

type ButtonGroupOrientation = 'horizontal' | 'vertical';

type ButtonGroupPosition = 'first' | 'middle' | 'last' | 'only';

interface ButtonGroupSeat {
  readonly orientation: ButtonGroupOrientation;
  readonly position: ButtonGroupPosition;
}

/** Where a control sits in a `ButtonGroup`; `null` outside one. A `Button` squares its inner corners from it. */
const ButtonGroupSeatContext = React.createContext<ButtonGroupSeat | null>(null);

/** A button in a `ButtonGroup`: its inner corners go square and the edge it shares with the one before it goes. */
const buttonSeatVariants = cva('focus-visible:z-10', {
  variants: {
    orientation: { horizontal: '', vertical: '' },
    position: { first: '', middle: 'rounded-none', last: '', only: '' },
  },
  compoundVariants: [
    { orientation: 'horizontal', position: 'first', className: 'rounded-r-none' },
    { orientation: 'horizontal', position: ['middle', 'last'], className: 'border-l-0' },
    { orientation: 'horizontal', position: 'last', className: 'rounded-l-none' },
    { orientation: 'vertical', position: 'first', className: 'rounded-b-none' },
    { orientation: 'vertical', position: ['middle', 'last'], className: 'border-t-0' },
    { orientation: 'vertical', position: 'last', className: 'rounded-t-none' },
  ],
});

type ButtonSize = NonNullable<Parameters<typeof buttonShape>[0]>['size'] & string;

/** The spinner follows the icon size: `icon-xs` at `xs`, `icon` in the `sm` and default buttons, `icon-lg` at `lg`. */
const SPINNER_SIZE: Record<ButtonSize, string> = {
  xs: 'size-icon-xs',
  sm: 'size-icon',
  'icon-sm': 'size-icon',
  default: 'size-icon',
  icon: 'size-icon',
  lg: 'size-icon-lg',
  'icon-lg': 'size-icon-lg',
};

interface ButtonStyleProps {
  intent?: Intent | undefined;
  emphasis?: Emphasis | undefined;
  size?: ButtonSize | undefined;
  /** No scale on press. */
  static?: boolean | undefined;
  seat?: ButtonGroupSeat | null | undefined;
  className?: string | undefined;
}

/** The button classes, for an element that must stay itself (a toolbar part, a calendar day). */
function buttonVariants({
  intent = 'neutral',
  emphasis,
  size,
  static: isStatic,
  seat,
  className,
}: ButtonStyleProps = {}): string {
  const resolvedEmphasis = emphasis ?? (intent === 'neutral' ? 'raised' : 'solid');
  return cn(
    intentVariants({ intent, emphasis: resolvedEmphasis, interactive: true }),
    buttonShape({ emphasis: resolvedEmphasis, size, static: isStatic ?? seat != null }),
    seat && buttonSeatVariants(seat),
    // A neutral ghost keeps its container's text color at rest: a muted toolbar sets `text-muted-foreground` once.
    intent === 'neutral' &&
      resolvedEmphasis === 'ghost' &&
      'text-current hover:text-foreground aria-expanded:text-foreground aria-pressed:not-disabled:text-foreground',
    className,
  );
}

/** A pending state shows at least this long, so a fast request does not flash the spinner. */
const MIN_PENDING_MS = 800;

/** `pending`, held true until it has been true for `MIN_PENDING_MS`. */
function useMinimumPending(pending: boolean): boolean {
  const [shown, setShown] = React.useState(pending);
  const since = React.useRef<number | null>(pending ? Date.now() : null);
  React.useEffect(() => {
    if (pending) {
      since.current ??= Date.now();
      setShown(true);
      return;
    }
    if (since.current === null) return;
    const remaining = MIN_PENDING_MS - (Date.now() - since.current);
    const done = () => {
      since.current = null;
      setShown(false);
    };
    if (remaining <= 0) {
      done();
      return;
    }
    const timer = setTimeout(done, remaining);
    return () => clearTimeout(timer);
  }, [pending]);
  return pending || shown;
}

/**
 * The label and the spinner roll through the button's box: pending, the label leaves through the top edge while the
 * spinner comes in through the bottom; done, the reverse. Each side is the box's full height, so a full translate takes
 * it all the way out. The label keeps the width. CSS transitions, so a quick toggle reverses from where it is and the
 * first render does not animate. Reduced motion: only the fades.
 */
function PendingSwap({ pending, size, children }: { pending: boolean; size: ButtonSize; children: React.ReactNode }) {
  return (
    <>
      {/* The label's window: in flow for the width, the button's full height, clipped top and bottom.
          `gap-[inherit]`: the label's parts keep the button's gap. */}
      <span className='inline-flex gap-[inherit] self-stretch overflow-y-clip'>
        {/* Hidden by a transform only: the label stays the button's accessible name while it is pending (`aria-busy`). */}
        <span
          data-slot='button-label'
          className={cn(
            'inline-flex items-center justify-center gap-[inherit] transition-[translate,opacity] duration-move ease-enter',
            pending && '-translate-y-full opacity-0 motion-reduce:translate-y-0',
          )}>
          {children}
        </span>
      </span>
      <span className='pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]'>
        <span
          className={cn(
            'absolute inset-0 flex items-center justify-center transition-[translate,opacity,visibility] duration-move ease-enter',
            !pending && 'invisible translate-y-full opacity-0 motion-reduce:translate-y-0',
          )}>
          {/* The CSS size wins over `size`. */}
          <Spinner className={SPINNER_SIZE[size]} />
        </span>
      </span>
    </>
  );
}

type ButtonProps = ButtonPrimitive.Props & Omit<ButtonStyleProps, 'className' | 'seat'> & { isLoading?: boolean };

type ButtonDefaultsValue = Pick<ButtonStyleProps, 'intent' | 'emphasis' | 'size'>;

const ButtonDefaultsContext = React.createContext<ButtonDefaultsValue>({});

/** What every `Button` inside takes unless it passes its own: a part that owns its buttons (`AlertAction`) sets them. */
function ButtonDefaults({ children, ...defaults }: ButtonDefaultsValue & { children: React.ReactNode }) {
  return <ButtonDefaultsContext value={defaults}>{children}</ButtonDefaultsContext>;
}

/** A native `type='button'` unless the caller passes `type='submit'`. */
function Button({
  className,
  intent: intentProp,
  emphasis: emphasisProp,
  size: sizeProp,
  static: isStatic,
  isLoading,
  disabled,
  focusableWhenDisabled,
  children,
  ...props
}: ButtonProps) {
  const defaults = React.use(ButtonDefaultsContext);
  const seat = React.use(ButtonGroupSeatContext);
  const intent = intentProp ?? defaults.intent;
  const emphasis = emphasisProp ?? defaults.emphasis;
  const size = sizeProp ?? defaults.size ?? 'default';
  const pending = useMinimumPending(isLoading === true);
  const nameCheck = useAccessibleNameCheck('Button', size.startsWith('icon'));
  // A router `<Link to>` or an `<a href>` stays a link for assistive tech; Base UI would announce it as a button.
  const renderProps = React.isValidElement(props.render) ? (props.render.props as Record<string, unknown>) : undefined;
  const isLink = renderProps !== undefined && ('to' in renderProps || 'href' in renderProps);
  return (
    <ButtonPrimitive
      data-slot='button'
      data-size={size}
      // A custom `render` (a router `Link`) is not a native button: Base UI then adds the button role and keys.
      nativeButton={props.render === undefined}
      className={(state) =>
        buttonVariants({
          intent,
          emphasis,
          size,
          static: isStatic,
          seat,
          className: typeof className === 'function' ? className(state) : className,
        })
      }
      // A pending button takes no second click and keeps focus: Base UI sets `aria-disabled` instead of the `disabled`
      // attribute, so the `disabled:` styles do not replace the spinner.
      disabled={disabled || pending}
      focusableWhenDisabled={pending || focusableWhenDisabled}
      aria-busy={pending || undefined}
      // Spread, not `role={undefined}`: Base UI's `mergeProps` copies `undefined` over its own `role='button'`.
      {...(isLink && { role: 'link' })}
      {...nameCheck}
      {...props}>
      {/* Only a button that can go pending wraps its label, so every other button keeps its children as they are. */}
      {isLoading === undefined ? (
        children
      ) : (
        <PendingSwap pending={pending} size={size}>
          {children}
        </PendingSwap>
      )}
    </ButtonPrimitive>
  );
}

export {
  Button,
  ButtonDefaults,
  ButtonGroupSeatContext,
  buttonVariants,
  type ButtonGroupOrientation,
  type ButtonGroupPosition,
  type ButtonProps,
};
