"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { usePick } from "@/lib/i18n/client";
import { cn } from "@/lib/zero/cn";

type Heading = { id: string; text: string };

/**
 * Beside a docs page on a wide screen: the page's sections, the one being read marked. (The page as
 * Markdown is in the header: page-actions.tsx.)
 */
export function PageOutline() {
  const path = usePathname();
  const { pick } = usePick();
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState("");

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

  return (
    <aside className="sticky top-24 hidden max-h-[calc(100svh-7.5rem)] content-start gap-5 self-start overflow-y-auto overscroll-contain pb-6 [scrollbar-color:var(--color-zero-line)_transparent] [scrollbar-width:thin] xl:grid">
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
