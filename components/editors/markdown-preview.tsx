"use client";

import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useJustWriteDocsStore } from "@/stores/justwrite-docs-store";
import SyntaxHighlighter from "react-shiki";
import { useTheme } from "next-themes";
import "github-markdown-css";
import "./markdown-preview.css";

export const MarkdownPreview = () => {
  const { theme } = useTheme();

  // states
  const docs = useJustWriteDocsStore.use.docs();

  return (
    <div className="markdown-body">
      <Markdown
        children={docs[0].content}
        remarkPlugins={[remarkGfm]}
        components={{
          code: (props) => {
            const { children, className, node, ...rest } = props;
            const match = /language-(\w+)/.exec(className || "");
            return match ? (
              <SyntaxHighlighter
                children={String(children).replace(/\n$/, "")}
                language={match[1]}
                theme={
                  theme === "dark" ? "everforest-dark" : "everforest-light"
                }
              />
            ) : (
              <SyntaxHighlighter
                children={String(children).replace(/\n$/, "")}
                language="plaintext"
                theme={
                  theme === "dark" ? "everforest-dark" : "everforest-light"
                }
              />
            );
          },
        }}
      />
    </div>
  );
};
