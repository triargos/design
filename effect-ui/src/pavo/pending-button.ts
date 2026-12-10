import { Effect, Schema, Stream } from 'effect';
import { Subscription, UiSchema, type View } from 'effect/ui';
import { Html } from 'effect/ui/html';
import { Button as KitButton } from 'effect/ui/kit';

import { buttonAttrs, type ButtonStyle } from './button.ts';
import { dataAttrs } from './data.ts';
import { INTENTS, EMPHASES } from './intent.ts';
import { Spinner } from './spinner.ts';

/** A pending state shows at least this long, so a fast request does not flash the spinner. */
export const MIN_PENDING_MS = 800;

const ButtonSize = Schema.Literals(['default', 'xs', 'sm', 'lg', 'icon-sm', 'icon', 'icon-lg']);

export const PendingButtonProps = Schema.Struct({
  pending: Schema.Boolean,
  intent: Schema.optional(Schema.Literals(INTENTS)),
  emphasis: Schema.optional(Schema.Literals(EMPHASES)),
  size: Schema.optional(ButtonSize),
  static: Schema.optional(Schema.Boolean),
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
 * The pending button's state machine: a component, so the hold timer lives in its Model. Call it through
 * `PendingButton`; a `Story` drives this one directly.
 */
export const PendingButtonComponent = Html.component({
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
    const pending = model.shown;
    return KitButton(h, {
      props: {
        disabled: props.disabled === true || pending,
        focusableWhenDisabled: pending,
        type: props.type,
      },
      onPress: PendingButtonMessage.PressedButton(),
    })
      .attrs({ ...buttonAttrs(props), 'aria-busy': pending ? 'true' : undefined })
      .children(
        h.span
          .attrs(dataAttrs({ slot: 'button-label-clip' }))
          .children(h.span.attrs(dataAttrs({ slot: 'button-label' })).children(h.slots.label)),
        h.span
          .attrs(dataAttrs({ slot: 'button-spinner-clip' }))
          .children(h.span.attrs(dataAttrs({ slot: 'button-spinner' })).children(Spinner(h))),
      );
  },
});

/**
 * A button that can go pending: the label rolls out through the top while a spinner rolls in from the bottom,
 * `aria-busy` is set, and the button stays focusable but takes no press. Pending shows for at least `MIN_PENDING_MS`,
 * so a fast request does not flash. Called like `Button`, plus `pending` in `props` and the `label`:
 *
 * `PendingButton(h, { key: 'save', intent: 'primary', props: { pending: model.saving }, onPress: Message.ClickedSave(), label: 'Save' })`
 *
 * It is a component, so the result is a child, not a builder: two in one view each need a `key`.
 */
export const PendingButton = <M>(
  h: Html.H<M>,
  options: ButtonStyle & {
    readonly key?: string | undefined;
    readonly props: {
      readonly pending: boolean;
      readonly disabled?: boolean | undefined;
      readonly type?: 'button' | 'submit' | 'reset' | undefined;
    };
    readonly onPress?: NoInfer<M> | undefined;
    readonly label: View.Input<M, never>;
  },
) => {
  const { onPress } = options;
  return PendingButtonComponent(h, {
    key: options.key,
    props: {
      ...options.props,
      intent: options.intent,
      emphasis: options.emphasis,
      size: options.size,
      static: options.static,
    },
    onEmit: { Pressed: () => onPress },
    slots: { label: options.label },
  });
};
