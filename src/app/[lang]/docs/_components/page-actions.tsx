"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/zero/button";
import { ButtonGroup } from "@/components/zero/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/zero/dropdown-menu";
import {
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  ExternalIcon,
} from "@/components/zero/icons";
import { markdownPath } from "@/lib/agent-prompt";
import { usePick } from "@/lib/i18n/client";
import { SITE_URL } from "@/lib/site";

/**
 * What a docs page offers an agent: the page as Markdown (scripts/build-llms.mts writes it next to
 * the page, at its address plus .md), copied, opened, or handed to Claude or ChatGPT with a prompt
 * that points at it.
 */
export function PageActions() {
  const pathname = usePathname();
  const { pick } = usePick();
  const [copied, setCopied] = useState(false);
  const md = markdownPath(pathname);
  const ask = pick({
    en: `Read ${SITE_URL}${md}, the docs for this zzzUI page, so I can ask you about it.`,
    zh: `请阅读 ${SITE_URL}${md}（zzzUI 的这页文档），我想就它向你提问。`,
  });

  const copy = async () => {
    // the fetch goes inside the ClipboardItem, so Safari still counts the click as the gesture
    const text = fetch(md).then((r) => r.text());
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/plain": text.then((t) => new Blob([t], { type: "text/plain" })),
        }),
      ]);
    } catch {
      await navigator.clipboard.writeText(await text);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const open = [
    {
      label: pick({ en: "View as Markdown", zh: "查看 Markdown" }),
      href: md,
    },
    {
      label: pick({ en: "Open in Claude", zh: "在 Claude 中打开" }),
      href: `https://claude.ai/new?q=${encodeURIComponent(ask)}`,
    },
    {
      label: pick({ en: "Open in ChatGPT", zh: "在 ChatGPT 中打开" }),
      href: `https://chatgpt.com/?q=${encodeURIComponent(ask)}`,
    },
  ];

  return (
    <ButtonGroup
      aria-label={pick({ en: "This page for AI", zh: "供 AI 使用的本页" })}
    >
      <Button variant="secondary" size="sm" onClick={copy}>
        {copied ? <CheckIcon className="text-zero-accent" /> : <CopyIcon />}
        {copied
          ? pick({ en: "Copied", zh: "已复制" })
          : pick({ en: "Copy as Markdown", zh: "复制为 Markdown" })}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="secondary"
              size="sm"
              aria-label={pick({
                en: "More ways to use this page with AI",
                zh: "在 AI 中使用本页的更多方式",
              })}
            />
          }
        >
          <ChevronDownIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {open.map((item) => (
            <DropdownMenuItem
              key={item.href}
              render={
                // biome-ignore lint/a11y/useAnchorContent: the menu item fills the link with its label
                <a href={item.href} target="_blank" rel="noreferrer" />
              }
            >
              {item.label}
              <ExternalIcon className="ms-auto" />
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}
