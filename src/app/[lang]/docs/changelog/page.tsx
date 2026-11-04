import { Fragment } from "react";
import { enter, type LangProps, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { docGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { DocHeader, DocSection, Prose } from "../_components/doc";
import { type Inline, releases } from "../_lib/changelog";

export const generateMetadata = metadataFor("/docs/changelog");

/** A line of the changelog, its bold, code and links kept. */
function Line({ parts }: { parts: Inline[] }) {
  return parts.map((part, i) => {
    const key = `${i}-${part.kind}`;
    if (part.kind === "strong") return <strong key={key}>{part.text}</strong>;
    if (part.kind === "code") return <code key={key}>{part.text}</code>;
    if (part.kind === "link")
      return (
        <a key={key} href={part.href}>
          {part.text}
        </a>
      );
    return <Fragment key={key}>{part.text}</Fragment>;
  });
}

const sectionNames: Record<string, string> = {
  Added: "新增",
  Changed: "变更",
  Fixed: "修复",
  Removed: "移除",
  Deprecated: "弃用",
  Security: "安全",
};

export default async function ChangelogPage({ params }: LangProps) {
  await enter(params);
  const all = releases();
  return (
    <>
      <JsonLd data={docGraph("/docs/changelog")} />
      <DocHeader
        title={pick({ en: "Changelog", zh: "更新日志" })}
        lead={pick({
          en: `Every release of zzzUI, newest first: what was added, changed and fixed. The latest is v${all[0]?.version}. Updating is installing again: shadcn add overwrites the files you choose.`,
          zh: `zzzUI 的所有版本，按时间倒序排列，列出每个版本的新增、变更与修复。最新版本为 v${all[0]?.version}。更新即重新安装：shadcn add 会覆盖所选的文件。更新日志以英文撰写。`,
        })}
      />
      {all.map((release) => (
        <DocSection
          key={release.version}
          id={`v${release.version.replaceAll(".", "-")}`}
          title={`v${release.version}`}
        >
          <Prose>
            <p className="font-bold font-zero-text text-zero-sm text-zero-text-3">
              {release.date}
              {release.href ? (
                <>
                  {" · "}
                  <a href={release.href}>
                    {pick({ en: "What changed", zh: "查看代码差异" })}
                  </a>
                </>
              ) : null}
            </p>
            {release.intro.map((parts) => (
              // a long command or address breaks anywhere, so a phone never scrolls sideways
              <p
                key={parts.map((p) => p.text).join("")}
                className="[overflow-wrap:anywhere]"
              >
                <Line parts={parts} />
              </p>
            ))}
            {release.sections.map((section) => (
              <Fragment key={section.title}>
                <h3 className="mt-2 font-black font-zero text-zero-lg text-zero-text italic">
                  {pick({
                    en: section.title,
                    zh: sectionNames[section.title] ?? section.title,
                  })}
                </h3>
                <ul className="grid list-disc gap-2 ps-5 marker:text-zero-text-3 [overflow-wrap:anywhere]">
                  {section.items.map((parts) => (
                    <li key={parts.map((p) => p.text).join("")}>
                      <Line parts={parts} />
                    </li>
                  ))}
                </ul>
              </Fragment>
            ))}
          </Prose>
        </DocSection>
      ))}
    </>
  );
}
