import { Effect, Schema, Stream } from 'effect';
import { Subscription, UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';
import { Button as KitButton } from 'effect/ui/kit';

import { buttonVariants } from './button.ts';
import { INTENTS, EMPHASES } from './intent.ts';
import { Spinner } from './spinner.ts';

/** A pending state shows at least this long, so a fast request does not flash the spinner. */
export const MIN_PENDING_MS = 800;

const ButtonSize = Schema.Literals(['default', 'xs', 'sm', 'lg', 'icon-sm', 'icon', 'icon-lg']);

const SPINNER_SIZE: Record<typeof ButtonSize.Type, string> = {
  xs: 'size-icon-xs',
  sm: 'size-icon',
  'icon-sm': 'size-icon',
  default: 'size-icon',
  icon: 'size-icon',
  lg: 'size-icon-lg',
  'icon-lg': 'size-icon-lg',
};

export const PendingButtonProps = Schema.Struct({
  pending: Schema.Boolean,
  intent: Schema.optional(Schema.Literals(INTENTS)),
  emphasis: Schema.optional(Schema.Literals(EMPHASES)),
  size: Schema.optional(ButtonSize),
  disabled: Schema.optional(Schema.Boolean),
  type: Schema.optional(Schema.Literals(['button', 'submit', 'reset'])),
});

export const PendingButtonEvents = UiSchema.TaggedEnum({ Pressed: {} });

export const PendingButtonMessage = UiSchema.TaggedEnum({
  ChangedPending: { pending: Schema.Boolean },
  ElapsedMinimum: {},
  PressedButton: {},
});

export const PendingButtonModel = Schema.Struct({
  /** The spinner shows: pending, or held until the minimum has passed. */
  shown: Schema.Boolean,
  /** The minimum has passed since the spinner came in. */
  elapsed: Schema.Boolean,
  /** Counts each time pending starts, so the timer restarts for every run. */
  run: Schema.Number,
});

const minimumPending = (run: number) =>
  Subscription.make('minimumPending', run, () =>
    Stream.fromEffect(Effect.sleep(MIN_PENDING_MS)).pipe(Stream.as(PendingButtonMessage.ElapsedMinimum())),
  );

/**
 * A button that can go pending: the label rolls out through the top while a spinner rolls in from the bottom,
 * `aria-busy` is set, and the button stays focusable but takes no press. Pending shows for at least `MIN_PENDING_MS`,
 * held by a keyed Subscription, so a fast request does not flash. The label is the `label` slot:
 *
 * `PendingButton(h, { props: { pending: model.saving, intent: 'primary' }, onEmit: { Pressed: () => Message.ClickedSave() }, slots: { label: 'Save' } })`
 */
export const PendingButton = Html.component({
  name: 'PendingButton',
  props: PendingButtonProps,
  model: PendingButtonModel,
  message: PendingButtonMessage,
  events: PendingButtonEvents,
  slots: ['label'],
}).make({
  init: ($) => ({ shown: $.props.pending, elapsed: false, run: $.props.pending ? 1 : 0 }),
  onPropsChange: (props, previous) =>
    props.pending === previous.pending ? undefined : PendingButtonMessage.ChangedPending({ pending: props.pending }),
  update: {
    ChangedPending: ($, { pending }) =>
      pending
        ? $.evolve({ shown: true, elapsed: false, run: (run) => run + 1 })
        : $.model.elapsed
          ? $.evolve({ shown: false })
          : $.model,
    ElapsedMinimum: ($) => $.evolve({ elapsed: true, shown: $.props.pending }),
    PressedButton: ($) => ($.model.shown ? $.model : $.emit(PendingButtonEvents.Pressed())),
  },
  subscriptions: ({ model }) => [model.shown && !model.elapsed && minimumPending(model.run)],
  view: (h, model) => {
    const { props } = h;
    const size = props.size ?? 'default';
    const pending = model.shown;
    return KitButton(h, {
      props: {
        disabled: props.disabled === true || pending,
        focusableWhenDisabled: pending,
        type: props.type,
      },
      onPress: PendingButtonMessage.PressedButton(),
    })
      .attrs({ 'data-slot': 'button', 'data-size': size, 'aria-busy': pending ? 'true' : undefined })
      .class(buttonVariants({ intent: props.intent, emphasis: props.emphasis, size }))
      .children(
        h.span.class('inline-flex gap-[inherit] self-stretch overflow-y-clip').children(
          h.span
            .attr('data-slot', 'button-label')
            .class(
              'inline-flex items-center justify-center gap-[inherit] transition-[translate,opacity] duration-move ease-enter',
              pending && '-translate-y-full opacity-0 motion-reduce:translate-y-0',
            )
            .children(h.slots.label),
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
      );
  },
});
