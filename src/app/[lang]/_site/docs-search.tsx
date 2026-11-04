"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/zero/button";
import {
  Command,
  CommandCollection,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/zero/command";
import { SearchIcon } from "@/components/zero/icons/search";
import { usePick } from "@/lib/i18n/client";

/** One docs page as the search knows it, in the reader's language. */
export type SearchPage = {
  /** The page's address, already in the reader's language. */
  value: string;
  label: string;
  description: string;
  /** More words that find it: its English name on a Chinese page, its group. */
  keywords: string;
};

export type SearchGroup = { value: string; items: SearchPage[] };

/** Every word typed must be somewhere in a page's title, description or keywords. */
function matches(page: SearchPage, query: string) {
  const text =
    `${page.label} ${page.description} ${page.keywords}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => text.includes(word));
}

/**
 * The search over every docs page: a button in the site header, and ⌘K (Ctrl K) anywhere, open a
 * command palette of the pages by their docs group; Enter or a click goes to the page.
 */
export function DocsSearch({ groups }: { groups: SearchGroup[] }) {
  const { pick } = usePick();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const go = (page: SearchPage) => {
    setOpen(false);
    router.push(page.value);
  };

  return (
    <>
      {/* its name is its text, which on a phone is there for screen readers only */}
      <Button
        variant="secondary"
        size="sm"
        onClick={() => setOpen(true)}
        className="max-sm:px-2"
      >
        <SearchIcon />
        <span className="max-md:sr-only">
          {pick({ en: "Search", zh: "搜索" })}
        </span>
        <kbd
          aria-hidden
          className="font-semibold font-zero-text text-zero-text-3 text-zero-xs not-italic max-md:hidden"
        >
          ⌘K
        </kbd>
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title={pick({ en: "Search the docs", zh: "搜索文档" })}
      >
        <Command
          items={groups}
          filter={(page, query) => matches(page as SearchPage, query)}
        >
          <CommandInput
            placeholder={pick({
              en: "Search components, blocks, guides…",
              zh: "搜索组件、代码块、指南……",
            })}
            aria-label={pick({ en: "Search the docs", zh: "搜索文档" })}
          />
          <CommandList>
            {(group: SearchGroup) => (
              <CommandGroup key={group.value} items={group.items}>
                <CommandGroupLabel>{group.value}</CommandGroupLabel>
                <CommandCollection>
                  {(page: SearchPage) => (
                    <CommandItem
                      key={page.value}
                      value={page}
                      onClick={() => go(page)}
                      className="h-auto items-start py-2"
                    >
                      <span className="grid min-w-0 gap-0.5">
                        <span>{page.label}</span>
                        <span className="truncate font-medium font-zero-text text-zero-xs text-zero-text-3 not-italic in-data-highlighted:text-zero-ink/70">
                          {page.description}
                        </span>
                      </span>
                    </CommandItem>
                  )}
                </CommandCollection>
              </CommandGroup>
            )}
          </CommandList>
          <CommandEmpty>
            {pick({ en: "No page matches.", zh: "没有匹配的页面。" })}
          </CommandEmpty>
          <div className="flex items-center justify-end gap-4 border-zero-line border-t-(length:--zero-stroke-thin) px-4 py-2 font-semibold font-zero-text text-zero-text-3 text-zero-xs">
            <span>
              <CommandShortcut className="ms-0 me-1.5">↑↓</CommandShortcut>
              {pick({ en: "Move", zh: "移动" })}
            </span>
            <span>
              <CommandShortcut className="ms-0 me-1.5">↵</CommandShortcut>
              {pick({ en: "Open", zh: "打开" })}
            </span>
            <span>
              <CommandShortcut className="ms-0 me-1.5">Esc</CommandShortcut>
              {pick({ en: "Close", zh: "关闭" })}
            </span>
          </div>
        </Command>
      </CommandDialog>
    </>
  );
}
