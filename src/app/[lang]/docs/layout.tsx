import { enter, type LangProps } from "@/lib/i18n/server";
import { SiteHeader } from "../_site/site-header";
import { DocsNav } from "./_components/nav";
import { PageOutline } from "./_components/page-outline";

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
        <main className="grid min-w-0 content-start gap-14">{children}</main>
        <PageOutline />
      </div>
    </div>
  );
}
