import { Effect, Schema, Stream } from 'effect';
import { Subscription, UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Icon, IconTrash, PendingButton } from '../../pavo/index.ts';

const Message = UiSchema.TaggedEnum({ ClickedFastRequest: {}, Answered: {} });

/**
 * `pending`: the label keeps the width; the spinner shows at least 800ms, so a fast request never flashes. A pending
 * button keeps focus and takes no second press: double-click the last one, it sends one request.
 */
export default Html.component({
  name: 'ButtonPending',
  model: Schema.Struct({ pending: Schema.Boolean, requests: Schema.Number }),
  message: Message,
}).make({
  init: () => ({ pending: false, requests: 0 }),
  update: {
    ClickedFastRequest: ($) => $.evolve({ pending: true, requests: (requests) => requests + 1 }),
    Answered: ($) => $.evolve({ pending: false }),
  },
  // The request: answers after 150ms.
  subscriptions: ({ model }) => [
    model.pending &&
      Subscription.make('request', model.requests, () =>
        Stream.fromEffect(Effect.sleep(150)).pipe(Stream.as(Message.Answered())),
      ),
  ],
  view: (h, model) =>
    h.div
      .class('flex flex-wrap items-center gap-2')
      .children(
        PendingButton(h, { key: 'save', intent: 'primary', props: { pending: true }, label: 'Save' }),
        PendingButton(h, {
          key: 'delete',
          intent: 'destructive',
          size: 'icon',
          props: { pending: true },
          label: Icon(h, IconTrash, { label: 'Delete' }),
        }),
        PendingButton(h, {
          key: 'fast',
          props: { pending: model.pending },
          onPress: Message.ClickedFastRequest(),
          label: 'Fast request',
        }),
        h.span
          .class('text-caption text-muted-foreground tabular-nums')
          .children(`Requests sent: ${model.requests}`),
      ),
});
