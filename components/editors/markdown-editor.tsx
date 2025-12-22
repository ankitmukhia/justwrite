"use client";

import { xcodeDark, xcodeLight } from "@uiw/codemirror-theme-xcode";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { languages } from "@codemirror/language-data";
import { EditorView } from "@codemirror/view";
// import { useJustWriteDocsStore } from "@/stores/justwrite-docs-store";
import CodeMirror from "@uiw/react-codemirror";
import { tags } from "@lezer/highlight";
import { useTheme } from "next-themes";

export const MarkdownEditor = () => {
  const { resolvedTheme } = useTheme();

  // states
  // const docs = useJustWriteDocsStore.use.docs();

  // actions
  // const setDocs = useJustWriteDocsStore.use.updateDoc();

  const syntaxStyle = HighlightStyle.define([
    {
      tag: tags.self,
      fontSize: "4em",
    },
    {
      tag: tags.heading1,
      fontSize: "1.6em",
      fontWeight: "bold",
    },
    {
      tag: tags.heading2,
      fontSize: "1.4em",
      fontWeight: "bold",
    },
    {
      tag: tags.heading3,
      fontSize: "1.2em",
      fontWeight: "bold",
    },
  ]);

  return (
    <CodeMirror
      value={""}
      theme={resolvedTheme === "dark" ? xcodeDark : xcodeLight}
      onChange={() => {}}
      extensions={[
        markdown({
          base: markdownLanguage,
          codeLanguages: languages,
          addKeymap: true,
        }),
        syntaxHighlighting(syntaxStyle),
        EditorView.lineWrapping,
        EditorView.theme({
          "&": {
            backgroundColor: "transparent !important",
            height: "100%",
            fontSize: "14px",
            border: "none !important",
            outline: "none !important",
          },
          ".cm-gutters": {
            backgroundColor: "transparent !important",
          },
          ".cm-focused": {
            borderStyle: "none !important",
          },
        }),
      ]}
    />
  );
};
