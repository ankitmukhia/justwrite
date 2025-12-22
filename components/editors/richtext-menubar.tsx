import type { Editor } from "@tiptap/react";
import { useEditorState } from "@tiptap/react";
import { useState } from "react";
import {
  RiHeading,
  RiBold,
  RiItalic,
  RiH1,
  RiH2,
  RiH3,
  RiH4,
  RiH5,
  RiH6,
  RiListUnordered,
  RiListOrdered2,
  RiStrikethrough,
  RiArrowGoBackLine,
  RiArrowGoForwardLine,
  RiCodeSSlashLine,
  RiUnderline,
  RiMarkPenLine,
  RiRulerLine,
  RiAttachment2,
} from "@remixicon/react";
import { SearchIcon, TagsIcon, XIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";
import { BlockQuoteIcon } from "@/assets/svg";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/components/ui/button-group";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "../ui/input";
import { customTags } from "@/constants/example";
import { useSidebar } from "@/components/ui/sidebar";
import { useJustwriteSettingsStore } from "@/stores/justwrite-settings-store";
import { Separator } from "../ui/separator";
import { duplicateTagToast } from "../ui/undo-toast";

const activeStyle = `bg-sidebar-border dark:bg-sidebar` as const;

export const RichTextMenuBar = ({
  editor,
  tags,
  setTags,
}: {
  editor: Editor;
  tags: string[];
  setTags: (tags: string[]) => void;
}) => {
  const { open } = useSidebar();

  const setIsSearchOpen = useJustwriteSettingsStore.use.setIsSearchOpen();

  const editorState = useEditorState({
    editor,
    selector: (ctx) => {
      return {
        isBold: ctx.editor.isActive("bold") ?? false,
        canBold: ctx.editor.can().chain().toggleBold().run() ?? false,
        isItalic: ctx.editor.isActive("italic") ?? false,
        canItalic: ctx.editor.can().chain().toggleItalic().run() ?? false,
        isStrike: ctx.editor.isActive("strike") ?? false,
        canStrike: ctx.editor.can().chain().toggleStrike().run() ?? false,
        isCode: ctx.editor.isActive("code") ?? false,
        canCode: ctx.editor.can().chain().toggleCode().run() ?? false,
        canClearMarks: ctx.editor.can().chain().unsetAllMarks().run() ?? false,
        isParagraph: ctx.editor.isActive("paragraph") ?? false,
        isHeading1: ctx.editor.isActive("heading", { level: 1 }) ?? false,
        isHeading2: ctx.editor.isActive("heading", { level: 2 }) ?? false,
        isHeading3: ctx.editor.isActive("heading", { level: 3 }) ?? false,
        isHeading4: ctx.editor.isActive("heading", { level: 4 }) ?? false,
        isHeading5: ctx.editor.isActive("heading", { level: 5 }) ?? false,
        isHeading6: ctx.editor.isActive("heading", { level: 6 }) ?? false,
        isBulletList: ctx.editor.isActive("bulletList") ?? false,
        isOrderedList: ctx.editor.isActive("orderedList") ?? false,
        isCodeBlock: ctx.editor.isActive("codeBlock") ?? false,
        isBlockquote: ctx.editor.isActive("blockquote") ?? false,
        canBlockquote:
          ctx.editor.can().chain().toggleBlockquote().run() ?? false,
        canUndo: ctx.editor.can().chain().undo().run() ?? false,
        canRedo: ctx.editor.can().chain().redo().run() ?? false,
        isUnderline: ctx.editor.isActive("underline") ?? false,
        canUnderline: ctx.editor.can().chain().toggleUnderline().run() ?? false,
        isHighlight: ctx.editor.isActive("highlight") ?? false,
        highlightYellow:
          ctx.editor.isActive("highlight", { color: "#fef08a" }) ?? false,
        highlightOrange:
          ctx.editor.isActive("highlight", { color: "#ffc078" }) ?? false,
        highlightGreen:
          ctx.editor.isActive("highlight", { color: "#8ce99a" }) ?? false,
        highlightBlue:
          ctx.editor.isActive("highlight", { color: "#74c0fc" }) ?? false,
        highlightPurple:
          ctx.editor.isActive("highlight", { color: "#b197fc" }) ?? false,
        highlightRed:
          ctx.editor.isActive("highlight", { color: "#ffa8a8" }) ?? false,
      };
    },
  });

  const [availableTags, setAvailableTags] = useState<string[]>(customTags);

  const updateTags = (tag: string) => {
    if (tags.includes(tag)) {
      duplicateTagToast("Tag is already tagged in the document");
      return;
    }
    setTags([...tags, tag]);
  };

  const addCustomTag = (tag: string) => {
    if (availableTags.includes(tag)) {
      duplicateTagToast("Tag already exists in the list");
      return;
    }
    setAvailableTags([...availableTags, tag]);
  };

  const deleteCustomTag = (e: React.MouseEvent, tag: string) => {
    e.stopPropagation();
    if (!customTags.includes(tag)) {
      setAvailableTags(availableTags.filter((t) => t !== tag));
    }
  };

  return (
    <ButtonGroup className="w-full">
      <ButtonGroup className="hidden sm:flex">
        {/* ... (Undo/Redo buttons remain unchanged) ... */}
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label="Undo"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editorState.canUndo}
          className={editorState.canUndo ? activeStyle : ""}
        >
          <RiArrowGoBackLine className="size-5" />
        </Button>

        <Button
          variant="ghost"
          size="icon-lg"
          aria-label="Redo"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editorState.canRedo}
          className={editorState.canRedo ? activeStyle : ""}
        >
          <RiArrowGoForwardLine className="size-5" />
        </Button>
      </ButtonGroup>

      <Separator
        orientation="vertical"
        className="data-[orientation=vertical]:h-4 self-center"
      />

      <ButtonGroup>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              className={
                editorState.isHeading1 ||
                editorState.isHeading2 ||
                editorState.isHeading3 ||
                editorState.isHeading4 ||
                editorState.isHeading5 ||
                editorState.isHeading6
                  ? activeStyle
                  : ""
              }
            >
              {editorState.isHeading1 ? (
                <RiH1 className="size-5" />
              ) : editorState.isHeading2 ? (
                <RiH2 className="size-5" />
              ) : editorState.isHeading3 ? (
                <RiH3 className="size-5" />
              ) : editorState.isHeading4 ? (
                <RiH4 className="size-5" />
              ) : editorState.isHeading5 ? (
                <RiH5 className="size-5" />
              ) : editorState.isHeading6 ? (
                <RiH6 className="size-5" />
              ) : (
                <RiHeading className="size-5" />
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem asChild className="w-full">
              <Button
                variant="ghost"
                className={cn(
                  "w-full h-10 px-3 justify-start",
                  editorState.isHeading1 ? activeStyle : "",
                )}
                onClick={() =>
                  editor.chain().focus().toggleHeading({ level: 1 }).run()
                }
              >
                <RiH1 className="size-5" /> Heading 1
              </Button>
            </DropdownMenuItem>
            {/* ... (Heading menu items) ... */}
            <DropdownMenuItem asChild className="w-full">
              <Button
                variant="ghost"
                className={cn(
                  "w-full h-10 px-3 justify-start",
                  editorState.isHeading2 ? activeStyle : "",
                )}
                onClick={() =>
                  editor.chain().focus().toggleHeading({ level: 2 }).run()
                }
              >
                <RiH2 className="size-5" /> Heading 2
              </Button>
            </DropdownMenuItem>
            <DropdownMenuItem asChild className="w-full">
              <Button
                variant="ghost"
                className={cn(
                  "w-full h-10 px-3 justify-start",
                  editorState.isHeading3 ? activeStyle : "",
                )}
                onClick={() =>
                  editor.chain().focus().toggleHeading({ level: 3 }).run()
                }
              >
                <RiH3 className="size-5" /> Heading 3
              </Button>
            </DropdownMenuItem>
            <DropdownMenuItem asChild className="w-full">
              <Button
                variant="ghost"
                className={cn(
                  "w-full h-10 px-3 justify-start",
                  editorState.isHeading4 ? activeStyle : "",
                )}
                onClick={() =>
                  editor.chain().focus().toggleHeading({ level: 4 }).run()
                }
              >
                <RiH4 className="size-5" /> Heading 4
              </Button>
            </DropdownMenuItem>
            <DropdownMenuItem asChild className="w-full">
              <Button
                variant="ghost"
                className={cn(
                  "w-full h-10 px-3 justify-start",
                  editorState.isHeading5 ? activeStyle : "",
                )}
                onClick={() =>
                  editor.chain().focus().toggleHeading({ level: 5 }).run()
                }
              >
                <RiH5 className="size-5" /> Heading 5
              </Button>
            </DropdownMenuItem>
            <DropdownMenuItem asChild className="w-full">
              <Button
                variant="ghost"
                className={cn(
                  "w-full h-10 px-3 justify-start",
                  editorState.isHeading6 ? activeStyle : "",
                )}
                onClick={() =>
                  editor.chain().focus().toggleHeading({ level: 6 }).run()
                }
              >
                <RiH6 className="size-5" /> Heading 6
              </Button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              className={
                editorState.isBulletList || editorState.isOrderedList
                  ? activeStyle
                  : ""
              }
            >
              {editorState.isBulletList ? (
                <RiListUnordered className="size-5" />
              ) : (
                <RiListOrdered2 className="size-5" />
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {/* Bullet lists */}
            <DropdownMenuItem asChild className="w-full">
              <Button
                variant="ghost"
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                className={cn(
                  "w-full h-10 px-3 justify-start",
                  editorState.isBulletList && activeStyle,
                )}
              >
                <RiListUnordered className="size-5" /> Bullet List
              </Button>
            </DropdownMenuItem>
            {/* Numbered lists */}
            <DropdownMenuItem asChild className="w-full">
              <Button
                variant="ghost"
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                className={cn(
                  "w-full h-10 px-3 justify-start",
                  editorState.isOrderedList ? activeStyle : "",
                )}
              >
                <RiListOrdered2 className="size-5" /> Ordered List
              </Button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          variant="ghost"
          size="icon-lg"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          disabled={!editorState.canBlockquote}
          className={editorState.isBlockquote ? activeStyle : ""}
        >
          <BlockQuoteIcon className="size-5" />
        </Button>
      </ButtonGroup>

      <Separator
        orientation="vertical"
        className="data-[orientation=vertical]:h-4 self-center"
      />

      <ButtonGroup>
        <Button
          variant="ghost"
          size="icon-lg"
          onClick={() => editor.chain().focus().toggleBold().run()}
          disabled={!editorState.canBold}
          className={editorState.isBold ? activeStyle : ""}
        >
          <RiBold className="size-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon-lg"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          disabled={!editorState.canItalic}
          className={editorState.isItalic ? activeStyle : ""}
        >
          <RiItalic className="size-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon-lg"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          disabled={!editorState.canStrike}
          className={editorState.isStrike ? activeStyle : ""}
        >
          <RiStrikethrough className="size-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon-lg"
          onClick={() => editor.chain().focus().toggleCode().run()}
          disabled={!editorState.canCode}
          className={editorState.isCode ? activeStyle : ""}
        >
          <RiCodeSSlashLine className="size-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon-lg"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          disabled={!editorState.canUnderline}
          className={editorState.isUnderline ? activeStyle : ""}
        >
          <RiUnderline className="size-5" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label="Highlight"
              className={editorState.isHighlight ? activeStyle : ""}
            >
              <RiMarkPenLine className="size-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-[140px]">
            {/* ... (Hightlight menu items) ... */}
            <DropdownMenuItem
              onClick={() => editor.chain().focus().unsetHighlight().run()}
              disabled={!editorState.isHighlight}
              className="flex items-center gap-2"
            >
              <span className="w-4 h-4 rounded border border-border bg-background" />
              <span>None</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                editor
                  .chain()
                  .focus()
                  .toggleHighlight({ color: "#fef08a" })
                  .run()
              }
              className={`flex items-center gap-2 ${
                editorState.highlightYellow ? activeStyle : ""
              }`}
            >
              <span
                className="w-4 h-4 rounded"
                style={{ backgroundColor: "#fef08a" }}
              />
              <span>Yellow</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                editor
                  .chain()
                  .focus()
                  .toggleHighlight({ color: "#ffc078" })
                  .run()
              }
              className={`flex items-center gap-2 ${
                editorState.highlightOrange ? activeStyle : ""
              }`}
            >
              <span
                className="w-4 h-4 rounded"
                style={{ backgroundColor: "#ffc078" }}
              />
              <span>Orange</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                editor
                  .chain()
                  .focus()
                  .toggleHighlight({ color: "#8ce99a" })
                  .run()
              }
              className={`flex items-center gap-2 ${
                editorState.highlightGreen ? activeStyle : ""
              }`}
            >
              <span
                className="w-4 h-4 rounded"
                style={{ backgroundColor: "#8ce99a" }}
              />
              <span>Green</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                editor
                  .chain()
                  .focus()
                  .toggleHighlight({ color: "#74c0fc" })
                  .run()
              }
              className={`flex items-center gap-2 ${
                editorState.highlightBlue ? activeStyle : ""
              }`}
            >
              <span
                className="w-4 h-4 rounded"
                style={{ backgroundColor: "#74c0fc" }}
              />
              <span>Blue</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                editor
                  .chain()
                  .focus()
                  .toggleHighlight({ color: "#b197fc" })
                  .run()
              }
              className={`flex items-center gap-2 ${
                editorState.highlightPurple ? activeStyle : ""
              }`}
            >
              <span
                className="w-4 h-4 rounded"
                style={{ backgroundColor: "#b197fc" }}
              />
              <span>Purple</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                editor
                  .chain()
                  .focus()
                  .toggleHighlight({ color: "#ffa8a8" })
                  .run()
              }
              className={`flex items-center gap-2 ${
                editorState.highlightRed ? activeStyle : ""
              }`}
            >
              <span
                className="w-4 h-4 rounded"
                style={{ backgroundColor: "#ffa8a8" }}
              />
              <span>Red</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>

      <Separator
        orientation="vertical"
        className="data-[orientation=vertical]:h-4 self-center"
      />

      <ButtonGroup>
        <Button
          variant="ghost"
          size="icon-lg"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
        >
          <RiRulerLine className="size-5" />
        </Button>
      </ButtonGroup>

      <Separator
        orientation="vertical"
        className="data-[orientation=vertical]:h-4 self-center"
      />

      <ButtonGroup>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon-lg">
              <TagsIcon className="size-5" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="p-2">
            <div className="flex flex-col gap-1.5">
              <div className="relative">
                <RiAttachment2 className="absolute left-2 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  placeholder="Add custom tag & Enter ↵"
                  className="bg-input/50 dark:bg-input/50 pl-8 rounded-[9px] focus-visible:ring-0 focus-visible:outline-none focus-visible:border-input"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const value = e.currentTarget.value.trim();
                      if (value) {
                        addCustomTag(value);
                        e.currentTarget.value = "";
                      }
                    }
                  }}
                />
              </div>

              <div className="flex flex-wrap gap-1">
                {availableTags.map((tag) => {
                  const isDefault = customTags.includes(tag);
                  return (
                    <div
                      key={tag}
                      className={cn(
                        "w-fit px-3 py-1.5 bg-background text-foreground hover:bg-muted cursor-pointer rounded-full text-sm flex items-center gap-1 border border-border transition-colors",
                        !isDefault && "pr-1.5",
                      )}
                      onClick={() => updateTags(tag)}
                    >
                      <span>{tag}</span>
                      {!isDefault && (
                        <button
                          className="hover:bg-muted-foreground/20 p-0.5 rounded-full transition-colors"
                          onClick={(e) => deleteCustomTag(e, tag)}
                        >
                          <XIcon className="size-3 text-muted-foreground hover:text-foreground" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {!open && (
          <Button
            variant="ghost"
            size="icon-lg"
            className=""
            onClick={() => setIsSearchOpen(true)}
          >
            <SearchIcon className="size-5" />
          </Button>
        )}
      </ButtonGroup>
    </ButtonGroup>
  );
};
