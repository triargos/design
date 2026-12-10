import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { type ButtonSize, Icon, Toggle } from '../../pavo/index.ts';
import { IconStar } from './icons.ts';

const SIZES = ['sm', 'default', 'lg'] as const satisfies ReadonlyArray<ButtonSize>;
const ICON_SIZES = ['icon-sm', 'icon', 'icon-lg'] as const satisfies ReadonlyArray<ButtonSize>;

const Message = UiSchema.TaggedEnum({ Toggled: { size: Schema.String, pressed: Schema.Boolean } });

/** As `Button`: `sm` 32 · `default` 36 · `lg` 40, and the `icon-*` squares. */
export default Html.component({
  name: 'ToggleSizes',
  model: Schema.Struct({ unstarred: Schema.Array(Schema.String) }),
  message: Message,
}).make({
  init: () => ({ unstarred: [] }),
  update: {
    Toggled: ($, { size, pressed }) =>
      $.evolve({ unstarred: (sizes) => (pressed ? sizes.filter((s) => s !== size) : [...sizes, size]) }),
  },
  view: (h, model) => {
    const toggle = (size: ButtonSize) =>
      Toggle(h, {
        size,
        props: { pressed: !model.unstarred.includes(size) },
        onToggle: ({ pressed }) => Message.Toggled({ size, pressed }),
      });
    return h.div
      .class('flex flex-wrap items-center gap-2')
      .children(
        ...SIZES.map((size) => toggle(size).children('Starred')),
        ...ICON_SIZES.map((size) => toggle(size).attr('aria-label', 'Starred').children(Icon(h, IconStar))),
      );
  },
});
