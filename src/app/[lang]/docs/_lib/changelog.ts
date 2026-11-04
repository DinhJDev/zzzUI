import { readFileSync } from "node:fs";
import { join } from "node:path";

/** A run of text in a changelog line: plain, bold, code or a link. */
export type Inline =
  | { kind: "text"; text: string }
  | { kind: "strong"; text: string }
  | { kind: "code"; text: string }
  | { kind: "link"; text: string; href: string };

export type Release = {
  version: string;
  date: string;
  /** The compare link at the bottom of the file, when there is one. */
  href?: string;
  /** The paragraph under the version, if any. */
  intro: Inline[][];
  sections: { title: string; items: Inline[][] }[];
};

/** Bold, code, [links](…) and bare addresses, in the order they come. */
function inline(text: string): Inline[] {
  const out: Inline[] = [];
  const pattern =
    /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)|(https?:\/\/[^\s)]+)/g;
  let at = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > at)
      out.push({ kind: "text", text: text.slice(at, match.index) });
    if (match[1]) out.push({ kind: "strong", text: match[1] });
    else if (match[2]) out.push({ kind: "code", text: match[2] });
    else if (match[3])
      out.push({ kind: "link", text: match[3], href: match[4] });
    else out.push({ kind: "link", text: match[5], href: match[5] });
    at = match.index + match[0].length;
  }
  if (at < text.length) out.push({ kind: "text", text: text.slice(at) });
  return out;
}

/**
 * CHANGELOG.md, read at build: the released versions, newest first, in the shape Keep a Changelog
 * gives them (a version heading, a paragraph, then Added / Changed / Fixed with their items).
 * Unreleased is left out: the site shows what has shipped.
 */
export function releases(): Release[] {
  const text = readFileSync(join(process.cwd(), "CHANGELOG.md"), "utf8");
  const links = new Map(
    [...text.matchAll(/^\[([^\]]+)\]:\s*(\S+)$/gm)].map((m) => [m[1], m[2]]),
  );
  const out: Release[] = [];
  let release: Release | undefined;
  let section: Release["sections"][number] | undefined;
  let item: string[] | undefined;
  let paragraph: string[] = [];
  const close = () => {
    if (item && section) section.items.push(inline(item.join(" ")));
    item = undefined;
    if (paragraph.length && release && !section)
      release.intro.push(inline(paragraph.join(" ")));
    paragraph = [];
  };
  for (const line of text.split("\n")) {
    const version = line.match(/^## \[([^\]]+)\](?: - (\S+))?/);
    if (version) {
      close();
      section = undefined;
      release =
        version[1] === "Unreleased"
          ? undefined
          : {
              version: version[1],
              date: version[2] ?? "",
              href: links.get(version[1]),
              intro: [],
              sections: [],
            };
      if (release) out.push(release);
      continue;
    }
    if (!release) continue;
    const heading = line.match(/^### (.+)/);
    if (heading) {
      close();
      section = { title: heading[1], items: [] };
      release.sections.push(section);
    } else if (line.startsWith("- ")) {
      close();
      item = [line.slice(2)];
    } else if (item && line.startsWith("  ")) {
      item.push(line.trim());
    } else if (line.trim() === "" || line.startsWith("[")) {
      close();
    } else if (!section) {
      paragraph.push(line.trim());
    }
  }
  close();
  return out;
}
