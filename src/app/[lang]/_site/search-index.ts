import { getLang, link } from "@/lib/i18n/server";
import { PAGES } from "@/seo/site";
import { docsNav } from "../docs/_nav";
import type { SearchGroup } from "./docs-search";

/**
 * What the docs search looks through, in the reader's language: the docs nav's groups and pages,
 * each with its title and description from src/seo/site.ts. A Chinese page also answers to its
 * English name, the name its code goes by.
 */
export function searchGroups(): SearchGroup[] {
  const lang = getLang();
  return docsNav.map(({ group, zh, pages }) => {
    const name = lang === "zh" ? zh : group;
    return {
      value: name,
      items: pages.map(({ href, title, zh: titleZh }) => {
        const seo = PAGES.find((p) => p.path === href);
        const copy = seo && lang === "zh" ? seo.zh : seo;
        const label = lang === "zh" && titleZh ? titleZh : title;
        return {
          value: link(href),
          // an overview is named after its group, so "Overview" alone does not read as a page
          label:
            title === "Overview"
              ? (copy?.title ?? `${name} ${label}`)
              : (copy?.title ?? label),
          description: copy?.description ?? "",
          keywords: `${title} ${seo?.title ?? ""} ${name} ${group}`,
        };
      }),
    };
  });
}
