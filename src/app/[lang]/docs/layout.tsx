import { existsSync } from "node:fs";
import { enter, type LangProps } from "@/lib/i18n/server";
import { REPO_URL } from "@/lib/site";
import { SiteHeader } from "../_site/site-header";
import { DocsNav } from "./_components/nav";
import { PageFooter } from "./_components/page-footer";
import { PageOutline } from "./_components/page-outline";
import { docsNav } from "./_nav";

const blob = (path: string) => `${REPO_URL}/blob/main/${path}`;

/**
 * Each page's source on GitHub: its page file, and the component or block it documents. Read
 * from the files when the pages are built, like the demos' sources.
 */
const pageSources = () =>
  Object.fromEntries(
    docsNav.flatMap(({ pages }) =>
      pages.flatMap(({ href }) => {
        const page = `src/app/[lang]${href}/page.tsx`;
        if (!existsSync(page)) return [];
        const slug = href.split("/").at(-1);
        const component = [
          `src/components/zero/${slug}.tsx`,
          `src/components/blocks/${slug}.tsx`,
        ].find((file) => href !== "/docs" && existsSync(file));
        return [
          [href, { page: blob(page), component: component && blob(component) }],
        ];
      }),
    ),
  );

export default async function DocsLayout({
  children,
  params,
}: LangProps & { children: React.ReactNode }) {
  await enter(params);
  return (
    <div className="min-h-svh bg-zero-ground bg-(image:--zero-hatch)">
      <SiteHeader />
      {/* on a wide screen a third column carries the page's sections and its copy button */}
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-14 lg:py-12 xl:max-w-7xl xl:grid-cols-[12rem_minmax(0,1fr)_11rem] xl:gap-12">
        <DocsNav />
        <main className="grid min-w-0 content-start gap-14">
          {children}
          <PageFooter sources={pageSources()} />
        </main>
        <PageOutline />
      </div>
    </div>
  );
}
