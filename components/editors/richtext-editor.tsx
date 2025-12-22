"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import { Placeholder } from "@tiptap/extensions";
import { RichTextMenuBar } from "./richtext-menubar";
import StarterKit from "@tiptap/starter-kit";
import Highlight from "@tiptap/extension-highlight";
import Link from "@tiptap/extension-link";
import { useSidebar } from "@/components/ui/sidebar";
import { useDebounce } from "@/hooks/use-debounce";
import { cn } from "@/lib/utils";
import { useJustWriteDocsStore, Docs } from "@/stores/justwrite-docs-store";
import { useEffect, useState, useRef } from "react";
import { AskAI } from "@/components/ask-ai";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { RiMenuLine } from "@remixicon/react";

export const RichTextEditor = ({ initialDoc }: { initialDoc?: Docs }) => {
  const updateDoc = useJustWriteDocsStore.use.updateDoc();
  const createDoc = useJustWriteDocsStore.use.createDoc();

  const [title, setTitle] = useState(initialDoc?.title || "");
  const [description, setDescription] = useState(initialDoc?.description || "");
  const [content, setContent] = useState(initialDoc?.content || "");
  const [tags, setTags] = useState<string[]>(initialDoc?.tags || []);
  const [currentId, setCurrentId] = useState(initialDoc?.id || null);

  const debouncedTitle = useDebounce(title, 1000);
  const debouncedDescription = useDebounce(description, 1000);
  const debouncedContent = useDebounce(content, 1000);
  const debouncedTags = useDebounce<string[]>(tags, 1000);

  // Use a ref to track currentId for the effect, to avoid triggering effect when ID changes
  // (prevents ghost creation when resetting ID to null)
  const currentIdRef = useRef(currentId);
  useEffect(() => {
    currentIdRef.current = currentId;
  }, [currentId]);

  useEffect(() => {
    if (
      !debouncedTitle &&
      !debouncedDescription &&
      !debouncedContent &&
      debouncedTags.length === 0
    )
      return;

    const id = currentIdRef.current;

    if (id) {
      updateDoc(id, {
        title: debouncedTitle,
        description: debouncedDescription,
        content: debouncedContent,
        tags: debouncedTags,
      });
    } else {
      // Create new doc
      const newDoc = createDoc({
        title: debouncedTitle || "Untitled",
        description: debouncedDescription,
        content: debouncedContent,
        tags: debouncedTags,
      });
      setCurrentId(newDoc.id);
      // We process the creation but stay on the current page as requested
    }
  }, [
    debouncedTitle,
    debouncedDescription,
    debouncedContent,
    debouncedTags,
    updateDoc,
    createDoc,
  ]);

  const { open } = useSidebar();
  const editor = useEditor({
    extensions: [
      Placeholder.configure({
        placeholder: "Write or paste your content here...",
      }),
      StarterKit,
      Highlight.configure({
        multicolor: true,
      }),
      Link.configure({
        HTMLAttributes: {
          class:
            "text-foreground/50 underline underline-offset-2 cursor-pointer transition-colors",
        },
      }),
    ],
    editorProps: {
      attributes: {
        class:
          "prose prose-base dark:prose-invert mx-auto focus:outline-none font-sans",
      },
    },
    content: content || "".trim(),
    onUpdate: ({ editor }) => {
      setContent(editor.getHTML());
    },
    immediatelyRender: false,
  });

  useEffect(() => {
    if (initialDoc && editor && editor.getHTML() !== initialDoc.content) {
      editor.commands.setContent(initialDoc.content);
      setTitle(initialDoc.title);
      setDescription(initialDoc.description);
      setContent(initialDoc.content);
      setTags(initialDoc.tags || []);
      setCurrentId(initialDoc.id);
    }
  }, [initialDoc, editor]);

  // Subscribe to store to detect external deletions (Reset Logic)
  // We place this logic AFTER useEditor to have access to the editor instance
  const currentDoc = useJustWriteDocsStore((state) =>
    currentId ? state.docs.find((d) => d.id === currentId) : undefined
  );

  useEffect(() => {
    // If we have a currentId (meaning we think we are editing a doc)
    // but the doc is gone from the store (and we are not just starting up where everything might be loading)
    // Then it was deleted. Reset state.
    if (currentId && !currentDoc && !initialDoc) {
      setTitle("");
      setDescription("");
      setContent("");
      setTags([]);
      if (editor) {
        editor.commands.setContent("");
      }
      setCurrentId(null);
      // Silently revert URL to /write since the slug is no longer valid
      window.history.replaceState(null, "", "/write");
    }
  }, [currentId, currentDoc, initialDoc, editor]);

  // Handle silent URL updates
  useEffect(() => {
    if (currentDoc && currentDoc.slug) {
      const currentPath = window.location.pathname;
      const expectedPath = `/write/${currentDoc.slug}`;
      const isDynamicPath =
        currentPath.startsWith("/write/") && currentPath !== "/write";

      if (isDynamicPath && currentPath !== expectedPath) {
        window.history.replaceState(null, "", expectedPath);
      }
    }
  }, [currentDoc]);

  if (!editor) {
    return null;
  }

  const handleAcceptTitle = (newTitle: string) => {
    setTitle(newTitle);
  };

  const handleAcceptDescription = (newDescription: string) => {
    setDescription(newDescription);
  };

  const handleAcceptContent = (newContent: string) => {
    setContent(newContent);
    editor.commands.setContent(newContent);
  };

  return (
    <>
      <div className="flex items-center justify-center">
        <AskAI
          title={title}
          description={description}
          content={content}
          onAcceptTitle={handleAcceptTitle}
          onAcceptDescription={handleAcceptDescription}
          onAcceptContent={handleAcceptContent}
        />
      </div>

      <div className="flex flex-col h-full max-w-xl mx-auto gap-6 mt-8">
        <input
          type="text"
          placeholder="Add title"
          className="text-3xl font-bold focus:outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Add description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="focus:outline-none placeholder:text-muted-foreground/70 resize-none min-h-fit max-h-full field-sizing-content"
        />

        {/* Mobile/Tablet: Popover with menu */}
        <div className="fixed bottom-2 left-2 z-50 lg:hidden">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="size-10 rounded-full shadow-lg bg-background"
              >
                <RiMenuLine className="size-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto p-2 max-w-[96vw] overflow-x-auto"
              align="start"
              side="top"
            >
              <RichTextMenuBar editor={editor} tags={tags} setTags={setTags} />
            </PopoverContent>
          </Popover>
        </div>

        <div
          className={cn(
            "fixed bottom-2 z-50 hidden lg:flex transition-[left] duration-200 ease-linear",
            open
              ? "left-[calc(var(--sidebar-width)+8px)]"
              : "left-[calc(var(--sidebar-width-icon)-34px)]"
          )}
        >
          <RichTextMenuBar editor={editor} tags={tags} setTags={setTags} />
        </div>

        <EditorContent editor={editor} className="self-start" />
      </div>
    </>
  );
};
