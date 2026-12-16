import { useCallback, useRef } from 'react';
import { PortableTextEditor } from '@portabletext/editor';
import type { PortableTextInputProps } from 'sanity';

/* The colour buttons (Gold, White, Cream, Brown, Black) switch each other off:
   click a new colour and the old one on the same words is turned off for you. */
const COLOURS = ['highlight', 'white', 'cream', 'brown', 'black'];

export function ColourInput(props: PortableTextInputProps) {
  const before = useRef<string[]>([]);
  const busy = useRef(false);
  const { onEditorChange } = props;

  const handle = useCallback<NonNullable<PortableTextInputProps['onEditorChange']>>(
    (change, editor) => {
      onEditorChange?.(change, editor);
      if (busy.current || (change.type !== 'mutation' && change.type !== 'selection')) return;
      try {
        const active = COLOURS.filter((m) => PortableTextEditor.isMarkActive(editor, m));
        if (change.type === 'mutation' && active.length > 1) {
          const added = active.filter((m) => !before.current.includes(m));
          const keep = added[added.length - 1] ?? active[active.length - 1];
          busy.current = true;
          for (const m of active) if (m !== keep) PortableTextEditor.toggleMark(editor, m);
          busy.current = false;
          before.current = [keep];
          return;
        }
        before.current = active;
      } catch {
        busy.current = false;
      }
    },
    [onEditorChange],
  );

  return props.renderDefault({ ...props, onEditorChange: handle });
}
