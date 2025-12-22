import { RichTextEditor } from "@/components/editors/richtext-editor";
// import { MarkdownEditor } from "@/components/editors/markdown-editor";
// import { MarkdownPreview } from "@/components/editors/markdown-preview";
import { ModeToggle } from "@/components/mode-toggle";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { PaintBucketIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { CustomTheme } from "@/components/custome-theme";

export default function Page() {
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

        <RichTextEditor />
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
}
