import { assert, describe, it } from '@effect/vitest';
import { Effect } from 'effect';
import { HtmlLocator, HtmlScene } from 'effect/ui/html/testing';
import { Story } from 'effect/ui/testing';

import { PendingButtonComponent, PendingButtonEvents, PendingButtonMessage } from './pending-button.ts';

describe('PendingButton', () => {
  it.effect('holds a fast pending state until the minimum has passed', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(PendingButtonComponent, { pending: false });
      s.props({ pending: true });
      assert.isTrue(s.model.shown);
      assert.deepStrictEqual(s.subscriptions, ['minimumPending:1']);
      // Done before the minimum: the spinner stays.
      s.props({ pending: false });
      assert.isTrue(s.model.shown);
      s.subscription('minimumPending:1', PendingButtonMessage.ElapsedMinimum());
      assert.isFalse(s.model.shown);
      assert.deepStrictEqual(s.subscriptions, []);
    }),
  );

  it.effect('ends a slow pending state at once', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(PendingButtonComponent, { pending: true });
      s.subscription('minimumPending:1', PendingButtonMessage.ElapsedMinimum());
      assert.isTrue(s.model.shown);
      s.props({ pending: false });
      assert.isFalse(s.model.shown);
    }),
  );

  it.effect('restarts the minimum for every run', () =>
    Effect.gen(function* () {
      const s = yield* Story.make(PendingButtonComponent, { pending: true });
      s.subscription('minimumPending:1', PendingButtonMessage.ElapsedMinimum());
      s.props({ pending: false }).props({ pending: true });
      assert.deepStrictEqual(s.subscriptions, ['minimumPending:2']);
    }),
  );

  it.effect('reports a press, and takes none while pending', () =>
    Effect.gen(function* () {
      // A Scene's name lookup doesn't read through a stand-in slot, so find the one button by role.
      const save = HtmlLocator.role('button');
      const s = yield* HtmlScene.make(
        PendingButtonComponent,
        { pending: false, intent: 'primary' },
        { slots: (h) => ({ label: h.span('Save') }) },
      );
      // The variants are data attributes, resolved: a primary button is solid.
      s.expect(save)
        .toHaveAttribute('data-intent', 'primary')
        .expect(save)
        .toHaveAttribute('data-emphasis', 'solid')
        .expect(save)
        .toHaveAttribute('data-size', 'default');
      s.expect(save).toHaveText('Save').click(save).emitted(PendingButtonEvents.Pressed());
      s.props({ pending: true })
        .expect(save)
        .toHaveAttribute('aria-busy', 'true')
        .expect(save)
        .toHaveAttribute('aria-disabled', 'true');
    }),
  );
});
