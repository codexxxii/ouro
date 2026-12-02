"use client";

import { useCreateBlockNote } from "@blocknote/react";
import {
  BlockNoteView,
  type Theme,
  darkDefaultTheme,
} from "@blocknote/mantine";
import "@blocknote/mantine/style.css";

const theme = {
  ...darkDefaultTheme,
  colors: {
    ...darkDefaultTheme.colors,
    editor: {
      background: "#18181b",
      text: "#d4d4d8",
    },
  },
} satisfies Theme;

export default function BlocknoteEditor() {
  const editor = useCreateBlockNote();

  return <BlockNoteView editor={editor} theme={theme} />;
}
