"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/zero/icons";
import { usePick } from "@/lib/i18n/client";
import { unlocalize } from "@/lib/i18n/locale";
import { docsNav } from "../_nav";

/** Every page in reading order, as the nav lists them. */
const pages = docsNav.flatMap(({ pages }) => pages);

/**
 * The end of every docs page: where its source is on GitHub (the page, and the component it
 * documents when there is one), and the pages before and after it in the nav.
 */
export function PageFooter({
  sources,
}: {
  /** Per page: the repository URLs of its page file and of its component, if any. */
  sources: Record<string, { page: string; component?: string }>;
}) {
  const { path } = unlocalize(usePathname());
  const { lang, link, pick } = usePick();
  const at = pages.findIndex((page) => page.href === path);
  if (at === -1) return null;
  const before = pages[at - 1];
  const after = pages[at + 1];
  const source = sources[path];
  const name = (page: (typeof pages)[number]) =>
    lang === "zh" && page.zh ? page.zh : page.title;

  return (
    <footer className="grid gap-6 border-zero-line border-t-(length:--zero-stroke-thin) pt-8">
      {source && (
        <p className="flex flex-wrap gap-x-6 gap-y-2 font-bold text-zero-sm">
          <SourceLink href={source.page}>
            {pick({ en: "This page on GitHub", zh: "在 GitHub 上查看本页" })}
          </SourceLink>
          {source.component && (
            <SourceLink href={source.component}>
              {pick({ en: "Component source", zh: "组件源码" })}
            </SourceLink>
          )}
        </p>
      )}
      <nav
        aria-label={pick({
          en: "Previous and next page",
          zh: "上一页与下一页",
        })}
        className="grid gap-3 sm:grid-cols-2"
      >
        {before ? (
          <Step
            href={link(before.href)}
            label={pick({ en: "Previous", zh: "上一页" })}
            title={name(before)}
          />
        ) : (
          <span className="max-sm:hidden" />
        )}
        {after && (
          <Step
            href={link(after.href)}
            label={pick({ en: "Next", zh: "下一页" })}
            title={name(after)}
            next
          />
        )}
      </nav>
    </footer>
  );
}

function Step({
  href,
  label,
  title,
  next,
}: {
  href: string;
  label: string;
  title: string;
  next?: boolean;
}) {
  return (
    <Link
      href={href}
      className="group grid gap-1 rounded-zero-box border-(length:--zero-stroke-thin) border-zero-line bg-zero-surface px-5 py-4 outline-none transition-colors duration-(--zero-dur-fast) hover:border-zero-text-3 hover:bg-zero-raised focus-visible:outline-solid focus-visible:outline-(length:--zero-stroke-thin) focus-visible:outline-zero-focus focus-visible:outline-offset-2 data-[next]:text-end"
      data-next={next ? "" : undefined}
    >
      <span className="font-bold font-zero text-zero-text-3 text-zero-xs uppercase italic tracking-[0.08em]">
        {label}
      </span>
      <span className="flex items-center gap-2 font-black font-zero text-zero-lg text-zero-text italic group-data-[next]:justify-end">
        {!next && <ArrowLeftIcon aria-hidden className="size-5 shrink-0" />}
        {title}
        {next && <ArrowRightIcon aria-hidden className="size-5 shrink-0" />}
      </span>
    </Link>
  );
}

function SourceLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-zero-text-2 underline-offset-4 outline-none hover:text-zero-text hover:underline focus-visible:underline focus-visible:outline-solid focus-visible:outline-(length:--zero-stroke-thin) focus-visible:outline-zero-focus focus-visible:outline-offset-2"
    >
      {children}
    </a>
  );
}
