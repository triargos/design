import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

import { Icon, Toggle } from '../../pavo/index.ts';
import { IconBold, IconItalic, IconUnderline } from './icons.ts';

const MARKS = [
  { mark: 'bold', label: 'Bold', icon: IconBold },
  { mark: 'italic', label: 'Italic', icon: IconItalic },
  { mark: 'underline', label: 'Underline', icon: IconUnderline },
] as const;

const Message = UiSchema.TaggedEnum({ Toggled: { mark: Schema.String, pressed: Schema.Boolean } });

/** Icon-only marks in a muted toolbar: each takes an `aria-label`; at rest they take the toolbar's text color. */
export default Html.component({
  name: 'ToggleToolbar',
  model: Schema.Struct({ marks: Schema.Array(Schema.String) }),
  message: Message,
}).make({
  init: () => ({ marks: ['bold'] }),
  update: {
    Toggled: ($, { mark, pressed }) =>
      $.evolve({ marks: (marks) => (pressed ? [...marks, mark] : marks.filter((m) => m !== mark)) }),
  },
  view: (h, model) =>
    h.div.class('flex items-center gap-0.5 text-muted-foreground').children(
      MARKS.map(({ mark, label, icon }) =>
        Toggle(h, {
          size: 'icon-sm',
          props: { pressed: model.marks.includes(mark) },
          onToggle: ({ pressed }) => Message.Toggled({ mark, pressed }),
        })
          .key(mark)
          .attr('aria-label', label)
          .children(Icon(h, icon)),
      ),
    ),
});
