"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/zero/button";
import { CheckIcon } from "@/components/zero/icons/check";
import { CopyIcon } from "@/components/zero/icons/copy";
import { usePick } from "@/lib/i18n/client";
import { cn } from "@/lib/zero/cn";

type Heading = { id: string; text: string };

const fences: Record<string, string> = {
  tsx: "tsx",
  ts: "ts",
  css: "css",
  json: "json",
  toml: "toml",
  md: "md",
  bash: "bash",
  sh: "bash",
  terminal: "bash",
  终端: "bash",
};

/** What a code block's caption says about its language: a file's extension, or a language's name. */
function fence(caption: string) {
  const name = caption.trim().toLowerCase();
  return fences[name.split(".").pop() ?? ""] ?? fences[name] ?? "";
}

/** Inline text with code, bold and links kept, as Markdown. */
function inline(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
  if (!(node instanceof HTMLElement)) return "";
  if (node.getAttribute("aria-hidden") === "true") return "";
  const inner = [...node.childNodes].map(inline).join("");
  switch (node.tagName) {
    case "CODE":
      return `\`${node.textContent}\``;
    case "STRONG":
    case "B":
      return `**${inner}**`;
    case "EM":
      return `*${inner}*`;
    case "A":
      return `[${inner}](${(node as HTMLAnchorElement).href})`;
    case "BR":
      return "\n";
    default:
      return inner;
  }
}

/**
 * A block of the page as Markdown; live demos are left out (their source comes after them), and
 * so are a playground's dials and the page's footer.
 */
function block(el: Element): string {
  if (!(el instanceof HTMLElement)) return "";
  if (
    el.matches(
      "[data-demo], [data-no-copy], footer, button, [hidden], [aria-hidden='true']",
    )
  )
    return "";
  // a page already left, kept hidden in the document
  if (!el.checkVisibility()) return "";
  switch (el.tagName) {
    case "H1":
      return `# ${el.textContent?.trim()}`;
    case "H2":
      return `## ${el.textContent?.trim()}`;
    case "H3":
      return `### ${el.textContent?.trim()}`;
    case "P":
      return inline(el).replace(/\s+/g, " ").trim();
    case "UL":
    case "OL":
      return [...el.children]
        .map(
          (li, i) =>
            `${el.tagName === "OL" ? `${i + 1}.` : "-"} ${inline(li).replace(/\s+/g, " ").trim()}`,
        )
        .join("\n");
    case "FIGURE": {
      // each line of a code block is a block of its own: join them with newlines
      const lines = [...el.querySelectorAll("pre code > span")];
      const code = lines.length
        ? lines.map((line) => line.textContent).join("\n")
        : (el.querySelector("pre")?.textContent ?? "");
      const caption = el.querySelector("figcaption span")?.textContent ?? "";
      return `\`\`\`${fence(caption)}\n${code.replace(/\n$/, "")}\n\`\`\``;
    }
    case "TABLE": {
      const rows = [...el.querySelectorAll("tr")].map((tr) =>
        [...tr.children].map((cell) =>
          inline(cell).replace(/\s+/g, " ").replace(/\|/g, "\\|").trim(),
        ),
      );
      if (!rows.length) return "";
      const head = `| ${rows[0].join(" | ")} |`;
      const rule = `| ${rows[0].map(() => "---").join(" | ")} |`;
      return [
        head,
        rule,
        ...rows.slice(1).map((r) => `| ${r.join(" | ")} |`),
      ].join("\n");
    }
    default:
      return [...el.children].map(block).filter(Boolean).join("\n\n");
  }
}

/**
 * Beside a docs page on a wide screen: the page's sections, the one being read marked, and a
 * button that copies the page as Markdown (for a coding agent, or notes). The Markdown is made
 * from the page itself, so it is always the page you see.
 */
export function PageOutline() {
  const path = usePathname();
  const { pick } = usePick();
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState("");
  const [copied, setCopied] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: read the new page's sections on every page change
  useEffect(() => {
    // pages already left stay in the document, hidden (Cache Components keeps them for going
    // back): only the page on screen counts, and an id only once
    const seen = new Set<string>();
    const sections = [
      ...document.querySelectorAll<HTMLElement>("main section[id]"),
    ].filter((section) => {
      if (!section.querySelector(":scope > h2") || !section.checkVisibility())
        return false;
      if (seen.has(section.id)) return false;
      seen.add(section.id);
      return true;
    });
    setHeadings(
      sections.map((section) => ({
        id: section.id,
        text: section.querySelector(":scope > h2")?.textContent ?? section.id,
      })),
    );
    setActive(sections[0]?.id ?? "");
    // the section whose top last passed a third of the way down the screen is the one being read
    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      { rootMargin: "-96px 0px -66% 0px" },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [path]);

  const copy = () => {
    const main = document.querySelector("main");
    if (!main) return;
    const markdown = `${block(main)
      .replace(/\n{3,}/g, "\n\n")
      .trim()}\n\nSource: ${location.href}\n`;
    navigator.clipboard.writeText(markdown).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <aside className="sticky top-24 hidden max-h-[calc(100svh-7.5rem)] content-start gap-5 self-start overflow-y-auto overscroll-contain pb-6 [scrollbar-color:var(--color-zero-line)_transparent] [scrollbar-width:thin] xl:grid">
      <Button variant="secondary" size="sm" onClick={copy}>
        {copied ? <CheckIcon /> : <CopyIcon />}
        {copied
          ? pick({ en: "Copied", zh: "已复制" })
          : pick({ en: "Copy as Markdown", zh: "复制为 Markdown" })}
      </Button>
      {headings.length > 1 ? (
        <nav
          aria-label={pick({ en: "On this page", zh: "本页内容" })}
          className="grid gap-2"
        >
          <p className="font-bold font-zero text-zero-text-3 text-zero-xs uppercase italic tracking-[0.08em]">
            {pick({ en: "On this page", zh: "本页内容" })}
          </p>
          <ul className="grid gap-1">
            {headings.map((heading) => (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  aria-current={active === heading.id ? "location" : undefined}
                  className={cn(
                    "flex items-center gap-2 py-0.5 font-bold font-zero text-zero-sm text-zero-text-2 italic outline-none",
                    "hover:text-zero-text focus-visible:text-zero-focus focus-visible:underline",
                    "before:h-[0.8em] before:w-[0.35em] before:shrink-0 before:-skew-x-(--zero-slant) before:bg-transparent",
                    "aria-[current=location]:text-zero-accent aria-[current=location]:before:bg-zero-accent",
                  )}
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </aside>
  );
}
