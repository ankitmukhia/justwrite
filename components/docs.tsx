"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useJustWriteDocsStore } from "@/stores/justwrite-docs-store";
import { SidebarTrigger } from "./ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { ModeToggle } from "./mode-toggle";
import { RichTextEditor } from "./editors/richtext-editor";
import { Button } from "./ui/button";
import { ButtonGroup } from "./ui/button-group";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { PaintBucketIcon } from "lucide-react";
import { CustomTheme } from "./custome-theme";

export const Docs = ({ slug }: { slug: string }) => {
  const router = useRouter();
  const doc = useJustWriteDocsStore((state) =>
    state.docs.find((doc) => doc.slug === slug),
  );

  useEffect(() => {
    if (!doc) {
      router.replace("/write");
    }
  }, [doc, router]);

  if (!doc) {
    return null;
  }

  return (
    <div>
      <div className="relative p-2 h-full mt-10">
        {/* <Group>
          <Panel>
            <MarkdownEditor />
          </Panel>
          <ResizableSeparator className="w-1 bg-border" />
          <Panel className="px-4">
            <MarkdownPreview />
          </Panel>
        </Group> */}

        <RichTextEditor initialDoc={doc} />
      </div>

      <footer className="fixed bottom-2 right-2 shrink-0 items-center flex justify-between gap-2 transition-[left] duration-200 ease-linear">
        <div className="flex items-center gap-2">
          <SidebarTrigger size="icon-lg" className="size-10" />
          <Separator
            orientation="vertical"
            className="data-[orientation=vertical]:h-4"
          />
        </div>
        <ButtonGroup>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost">
                <PaintBucketIcon />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              align="end"
              className="max-h-64 p-0 overflow-hidden"
            >
              <CustomTheme />
            </PopoverContent>
          </Popover>
          <ModeToggle />
        </ButtonGroup>
      </footer>
    </div>
  );
};
