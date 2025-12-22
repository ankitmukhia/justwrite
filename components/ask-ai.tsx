"use client";

import { useState } from "react";
import { experimental_useObject as useObject } from "@ai-sdk/react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Separator } from "./ui/separator";
import { aiEditSchema, AIAction } from "@/lib/schemas/ai-edit-schema";
import { Button } from "./ui/button";
import {
  RiSparklingFill,
  RiEditLine,
  RiPencilLine,
  RiMagicLine,
  RiLightbulbLine,
  RiChatQuoteLine,
  RiCheckLine,
  RiLoader4Line,
} from "@remixicon/react";
import { noDocsToast } from "./ui/undo-toast";
import { cn } from "@/lib/utils";

const AI_ACTIONS: { id: AIAction; label: string; icon: React.ReactNode }[] = [
  { id: "summarize", label: "Summarize", icon: <RiSparklingFill size={16} /> },
  { id: "fix_grammar", label: "Fix Grammar", icon: <RiEditLine size={16} /> },
  { id: "simplify", label: "Simplify", icon: <RiPencilLine size={16} /> },
  {
    id: "change_tone",
    label: "Change Tone",
    icon: <RiChatQuoteLine size={16} />,
  },
  {
    id: "continue_writing",
    label: "Continue Writing",
    icon: <RiMagicLine size={16} />,
  },
  {
    id: "brainstorm",
    label: "Brainstorm",
    icon: <RiLightbulbLine size={16} />,
  },
];

interface AskAIProps {
  title: string;
  description: string;
  content: string;
  onAcceptTitle: (title: string) => void;
  onAcceptDescription: (description: string) => void;
  onAcceptContent: (content: string) => void;
}

export const AskAI = ({
  title,
  description,
  content,
  onAcceptTitle,
  onAcceptDescription,
  onAcceptContent,
}: AskAIProps) => {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [activeActionId, setActiveActionId] = useState<AIAction | null>(null);
  const [acceptedFields, setAcceptedFields] = useState<{
    title: boolean;
    description: boolean;
    content: boolean;
  }>({ title: false, description: false, content: false });

  const { object, submit, isLoading, error, stop } = useObject({
    api: "/api/ai-edit",
    schema: aiEditSchema,
    onFinish: () => {
      // Reset accepted fields when new response comes
      setAcceptedFields({ title: false, description: false, content: false });
    },
  });

  const handleActionClick = (action: AIAction) => {
    if (!title || !description || !content) {
      noDocsToast();
      return;
    }
    setActiveActionId(action);
    setPopoverOpen(true);
    setAcceptedFields({ title: false, description: false, content: false });
    submit({ title, description, content, action });
  };

  const handleAcceptTitle = () => {
    if (object?.title) {
      onAcceptTitle(object.title);
      setAcceptedFields((prev) => ({ ...prev, title: true }));
    }
  };

  const handleAcceptDescription = () => {
    if (object?.description) {
      onAcceptDescription(object.description);
      setAcceptedFields((prev) => ({ ...prev, description: true }));
    }
  };

  const handleAcceptContent = () => {
    if (object?.content) {
      onAcceptContent(object.content);
      setAcceptedFields((prev) => ({ ...prev, content: true }));
    }
  };

  const allFieldsAccepted =
    acceptedFields.title &&
    acceptedFields.description &&
    acceptedFields.content;

  return (
    <div className="flex items-center gap-1 flex-wrap">
      {AI_ACTIONS.map((action) => (
        <Popover
          key={action.id}
          open={popoverOpen && isLoading ? false : undefined}
          onOpenChange={setPopoverOpen}
        >
          <PopoverTrigger asChild>
            <Button
              onClick={() => handleActionClick(action.id)}
              disabled={isLoading}
              className="relative"
            >
              {action.icon}
              {action.label}

              {isLoading && action.id === activeActionId && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-foreground/70">
                  <div className="flex space-x-1 justify-center items-center">
                    <span className="sr-only">Loading...</span>
                    <div className="h-1 w-1 bg-background rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="h-1 w-1 bg-background rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="h-1 w-1 bg-background rounded-full animate-bounce" />
                  </div>
                </div>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-[400px] max-h-[500px] overflow-y-auto p-0"
            align="start"
            sideOffset={8}
          >
            <AIResultPanel
              object={object}
              isLoading={isLoading}
              error={error}
              acceptedFields={acceptedFields}
              allFieldsAccepted={allFieldsAccepted}
              onAcceptTitle={handleAcceptTitle}
              onAcceptDescription={handleAcceptDescription}
              onAcceptContent={handleAcceptContent}
              onStop={stop}
              onClose={() => setPopoverOpen(false)}
            />
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
};

interface AIResultPanelProps {
  object:
    | { title?: string; description?: string; content?: string }
    | undefined;
  isLoading: boolean;
  error: Error | undefined;
  acceptedFields: { title: boolean; description: boolean; content: boolean };
  allFieldsAccepted: boolean;
  onAcceptTitle: () => void;
  onAcceptDescription: () => void;
  onAcceptContent: () => void;
  onStop: () => void;
  onClose: () => void;
}

const AIResultPanel = ({
  object,
  isLoading,
  error,
  acceptedFields,
  allFieldsAccepted,
  onAcceptTitle,
  onAcceptDescription,
  onAcceptContent,
  onStop,
  onClose,
}: AIResultPanelProps) => {
  if (error) {
    return (
      <div className="p-4">
        <div className="text-destructive text-sm">
          <p className="font-medium">Error generating content</p>
          <p className="text-muted-foreground mt-1">{error.message}</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onClose}
          className="mt-3 w-full"
        >
          Close
        </Button>
      </div>
    );
  }

  if (!object && isLoading) {
    return (
      <div className="p-6 flex flex-col items-center justify-center gap-3">
        <RiLoader4Line className="size-6 animate-spin text-muted-foreground" />
        <p className="text-sm text-muted-foreground">Generating...</p>
        <Button variant="outline" size="sm" onClick={onStop}>
          Cancel
        </Button>
      </div>
    );
  }

  if (!object) {
    return (
      <div className="p-4 text-sm text-muted-foreground text-center">
        No content generated yet.
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <div className="px-4 py-3 border-b bg-muted/30">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-medium flex items-center gap-2">
            <RiSparklingFill className="size-4 text-primary" />
            AI Suggestions
          </h4>
          {isLoading && (
            <div className="flex items-center gap-2">
              <RiLoader4Line className="size-4 animate-spin text-muted-foreground" />
              <Button
                variant="ghost"
                size="sm"
                onClick={onStop}
                className="h-6 text-xs"
              >
                Stop
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Title Section */}
      <FieldSection
        label="Title"
        value={object.title}
        isAccepted={acceptedFields.title}
        isLoading={isLoading && !object.title}
        onAccept={onAcceptTitle}
      />

      <Separator />

      {/* Description Section */}
      <FieldSection
        label="Description"
        value={object.description}
        isAccepted={acceptedFields.description}
        isLoading={isLoading && !object.description}
        onAccept={onAcceptDescription}
      />

      <Separator />

      {/* Content Section */}
      <FieldSection
        label="Content"
        value={object.content}
        isAccepted={acceptedFields.content}
        isLoading={isLoading && !object.content}
        onAccept={onAcceptContent}
        isContent
      />

      {/* Footer */}
      {allFieldsAccepted && (
        <div className="px-4 py-3 border-t bg-green-50 dark:bg-green-950/20">
          <div className="flex items-center justify-between">
            <p className="text-sm text-green-600 dark:text-green-400 flex items-center gap-2">
              <RiCheckLine className="size-4" />
              All changes applied!
            </p>
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

interface FieldSectionProps {
  label: string;
  value: string | undefined;
  isAccepted: boolean;
  isLoading: boolean;
  onAccept: () => void;
  isContent?: boolean;
}

const FieldSection = ({
  label,
  value,
  isAccepted,
  isLoading,
  onAccept,
  isContent = false,
}: FieldSectionProps) => {
  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          {label}
        </span>
        {isAccepted && (
          <span className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
            <RiCheckLine className="size-3" />
            Applied
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="flex items-center gap-2 py-2">
          <RiLoader4Line className="size-4 animate-spin text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Generating...</span>
        </div>
      ) : value ? (
        <>
          <div
            className={cn(
              "text-sm bg-muted/50 rounded-md p-3 mb-3 border",
              isContent ? "max-h-40 overflow-y-auto whitespace-pre-wrap" : "",
              isAccepted && "opacity-60",
            )}
          >
            {value}
          </div>
          <Button
            size="sm"
            variant={isAccepted ? "outline" : "default"}
            onClick={onAccept}
            disabled={isAccepted}
            className="w-full gap-1.5"
          >
            {isAccepted ? (
              <>
                <RiCheckLine className="size-4" />
                Accepted
              </>
            ) : (
              <>Accept {label}</>
            )}
          </Button>
        </>
      ) : (
        <p className="text-sm text-muted-foreground italic py-2">
          Waiting for content...
        </p>
      )}
    </div>
  );
};
