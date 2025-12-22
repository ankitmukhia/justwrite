"use client";

import * as React from "react";
import { RiSearch2Line } from "@remixicon/react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { getNoteGradient } from "@/lib/gradients";
import { Button } from "./ui/button";
import { Search } from "./search";
import { useJustWriteDocsStore, Docs } from "@/stores/justwrite-docs-store";
import { formatTimestamp } from "@/lib/utils";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { showUndoToast } from "./ui/undo-toast";

export function AppSidebar() {
  const docs = useJustWriteDocsStore.use.docs();
  const deleteDoc = useJustWriteDocsStore.use.deleteDoc();
  const createDoc = useJustWriteDocsStore.use.createDoc();
  const router = useRouter();
  const pathname = usePathname();

  const handleDelete = (e: React.MouseEvent, doc: Docs) => {
    e.preventDefault();
    e.stopPropagation();

    // Optimistically delete
    deleteDoc(doc.id);
    if (pathname === `/write/${doc.slug}`) {
      router.push("/write");
    }

    showUndoToast({
      title: "Document deleted",
      description: `"${doc.title}" has been moved to trash.`,
      onUndo: () => {
        createDoc(doc);
        if (pathname === `/write/${doc.slug}`) {
          router.push(`/write/${doc.slug}`);
        }
      },
    });
  };

  return (
    <Sidebar>
      <SidebarHeader className="gap-3.5 p-2">
        <Search />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent className="flex flex-col gap-1">
            {docs.map((doc, index) => (
              <div key={doc.id} className="group relative">
                <Link href={`/write/${doc.slug}`} className="block">
                  <div
                    className={cn(
                      "bg-linear-to-t absolute h-full w-[3px] z-10",
                      getNoteGradient(index),
                    )}
                  />

                  <div
                    className={cn(
                      "bg-background hover:bg-sidebar-accent relative flex flex-col items-start gap-2.5 px-4 py-4 text-sm leading-tight transition-colors",
                    )}
                  >
                    <div className="flex w-full items-center justify-between">
                      <div className="font-semibold tracking-tight">
                        <span>{doc.title}</span>
                      </div>
                      <div className="flex h-5 items-center justify-end">
                        <span className="ml-auto text-[10px] font-medium text-muted-foreground uppercase tracking-wider group-hover:hidden">
                          {formatTimestamp(doc.timestamp)}
                        </span>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="hidden size-6 text-muted-foreground hover:text-destructive/80 group-hover:inline-flex"
                          onClick={(e) => handleDelete(e, doc)}
                        >
                          <Trash2 className="size-3.5" />
                        </Button>
                      </div>
                    </div>

                    <span className="line-clamp-3 text-muted-foreground/80 w-[240px] text-xs leading-normal whitespace-break-spaces">
                      {doc.description.length > 100
                        ? doc.description.slice(0, 100).concat("...")
                        : doc.description}
                    </span>
                    <div className="mt-1 flex w-full items-center gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {doc.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-sidebar-accent text-sidebar-accent-foreground rounded-full px-2 py-0.5 text-[10px] font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="ml-auto text-[10px] text-muted-foreground/60">
                        {doc.content.length} words
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
