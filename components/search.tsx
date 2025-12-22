"use client";

import { useState } from "react";
import { RiSearch2Line } from "@remixicon/react";
import { Button } from "./ui/button";
import {
  CommandDialog,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "./ui/command";
import { useJustwriteSettingsStore } from "@/stores/justwrite-settings-store";
import { LibraryBigIcon } from "lucide-react";
import { useJustWriteDocsStore } from "@/stores/justwrite-docs-store";
import { Input } from "./ui/input";
import { useRouter } from "next/navigation";

export const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const isSearchOpen = useJustwriteSettingsStore.use.isSearchOpen();
  const setIsSearchOpen = useJustwriteSettingsStore.use.setIsSearchOpen();
  const docs = useJustWriteDocsStore.use.docs();
  const router = useRouter();

  const filteredDocs = docs.filter(
    (doc) =>
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
  );

  const handleSelect = (slug: string) => {
    setIsSearchOpen(false);
    setSearchQuery("");
    router.push(`/write/${slug}`);
  };

  return (
    <>
      <Button
        variant="outline"
        className="flex justify-start"
        onClick={() => setIsSearchOpen(true)}
      >
        <RiSearch2Line className="text-sidebar-foreground/60" />
        <span className="text-sidebar-foreground/60">Search</span>
      </Button>

      <CommandDialog
        open={isSearchOpen}
        onOpenChange={setIsSearchOpen}
        className="rounded-2xl ring-4 ring-sidebar-border/90 border-0"
        showCloseButton={false}
      >
        <div className="relative p-2">
          <RiSearch2Line className="absolute left-4 top-1/2 -translate-y-1/2 text-sidebar-foreground/60 size-4" />
          <Input
            placeholder="Search your writings"
            className="bg-input/50 dark:bg-input/50 pl-8 rounded-[9px] focus-visible:ring-0 focus-visible:outline-none focus-visible:border-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {searchQuery.length > 0 ? (
            <CommandGroup heading="Results">
              {filteredDocs.map((doc) => (
                <CommandItem
                  key={doc.id}
                  onSelect={() => handleSelect(doc.slug)}
                  className="flex flex-col items-start gap-1 rounded-[9px]"
                >
                  <div className="font-medium">{doc.title}</div>
                  <div className="text-xs text-muted-foreground line-clamp-1">
                    {doc.description}
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          ) : (
            <CommandGroup heading="Suggestions">
              {docs.slice(0, 3).map((doc) => (
                <CommandItem
                  key={doc.id}
                  onSelect={() => handleSelect(doc.slug)}
                  className="h-9 rounded-[9px]"
                >
                  <LibraryBigIcon />
                  {doc.title}
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </CommandList>
      </CommandDialog>
    </>
  );
};
