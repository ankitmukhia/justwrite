"use client";

import { toast as sonnerToast } from "sonner";
import { Button } from "./button";

interface ToastProps {
  id: string | number;
  title: string;
  description: string;
  onUndo: () => void;
}

function Toast({ id, title, description, onUndo }: ToastProps) {
  return (
    <div className="flex w-full items-center gap-4 rounded-lg border bg-background p-4 shadow-lg text-foreground">
      <div className="flex-1">
        <h3 className="font-medium">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          onUndo();
          sonnerToast.dismiss(id);
        }}
      >
        Undo
      </Button>
    </div>
  );
}

export function showUndoToast({
  title,
  description,
  onUndo,
}: Omit<ToastProps, "id">) {
  sonnerToast.custom((id) => (
    <Toast id={id} title={title} description={description} onUndo={onUndo} />
  ));
}

function DuplicateTagToast({
  id,
  message,
}: {
  id: string | number;
  message: string;
}) {
  return (
    <div className="flex w-full items-center gap-4 rounded-lg border bg-background p-4 shadow-lg text-foreground">
      <div className="flex-1">
        <h3 className="font-medium">Tag already exists</h3>
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
    </div>
  );
}

export function duplicateTagToast(message: string) {
  sonnerToast.custom((id) => <DuplicateTagToast id={id} message={message} />);
}

function NoDocsToast({ id }: { id: string | number }) {
  return (
    <div className="flex w-full items-center gap-4 rounded-lg border bg-background p-4 shadow-lg text-foreground">
      <div className="flex-1">
        <h3 className="font-medium">No documents found</h3>
        <p className="text-sm text-muted-foreground">
          Please create a document to continue.
        </p>
      </div>
    </div>
  );
}

export function noDocsToast() {
  sonnerToast.custom((id) => <NoDocsToast id={id} />);
}
