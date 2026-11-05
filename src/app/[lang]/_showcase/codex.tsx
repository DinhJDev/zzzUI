import Link from "next/link";
import { link, pick } from "@/lib/i18n/server";
import { docsNav } from "../docs/_nav";

/*
 * Everything in the box, by family, read straight from the docs' own navigation so the two never
 * disagree: Start, Charts and Guides are ways in, not parts, and every group's overview page is
 * left out. Set in columns, like the index at the back of a manual.
 */

const ways = new Set(["Start", "Guides", "Charts"]);

export const codexGroups = docsNav
  .filter((group) => !ways.has(group.group))
  .map((group) => ({
    ...group,
    pages: group.pages.filter((page) => !page.title.startsWith("Overview")),
  }));

/** How many components and blocks the codex lists: the counts the home page quotes. */
export const counts = {
  blocks: codexGroups.find((g) => g.group === "Blocks")?.pages.length ?? 0,
  components: codexGroups
    .filter((g) => g.group !== "Blocks" && g.group !== "Foundation")
    .reduce((sum, g) => sum + g.pages.length, 0),
};

const slug = (name: string) => name.toLowerCase().replace(/\W+/g, "-");

export function Codex() {
  return (
    <div className="columns-2 gap-x-6 sm:columns-[14rem] sm:gap-x-10">
      {codexGroups.map((group) => (
        <section
          key={group.group}
          aria-labelledby={`codex-${slug(group.group)}`}
          className="mb-10 break-inside-avoid"
        >
          <h3
            id={`codex-${slug(group.group)}`}
            className="mb-3 flex items-baseline justify-between gap-4 border-zero-line border-b-(length:--zero-stroke-thin) pb-2 font-black font-zero text-zero-md italic"
          >
            {pick({ en: group.group, zh: group.zh })}
            <span className="font-bold font-zero-text text-zero-text-3 text-zero-xs not-italic tabular-nums">
              {group.pages.length}
            </span>
          </h3>
          <ul className="grid gap-1">
            {group.pages.map((page) => (
              <li key={page.href}>
                <Link
                  href={link(page.href)}
                  className="group/codex flex items-center gap-2 py-0.5 font-medium text-zero-sm text-zero-text-2 outline-none hover:text-zero-text focus-visible:text-zero-focus"
                >
                  <span
                    aria-hidden
                    className="h-[0.8em] w-[0.3em] -skew-x-(--zero-slant) bg-zero-line transition-colors duration-(--zero-dur-fast) group-hover/codex:bg-zero-accent group-focus-visible/codex:bg-zero-focus"
                  />
                  {"zh" in page && page.zh
                    ? pick({ en: page.title, zh: page.zh })
                    : page.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
