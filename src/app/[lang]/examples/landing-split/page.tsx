import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { SiteHeader } from "@/app/[lang]/_site/site-header";
import { buttonVariants } from "@/components/zero/button";
import { ArrowRightIcon } from "@/components/zero/icons";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { REGISTRY_URL } from "@/lib/site";
import { exampleGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { CodeBlock } from "../../docs/_components/code-block";
import { SplitStage } from "./_components/split-stage";

/*
 * Another way to lay out zzzUI's home page, kept as an example: code and screen side by side.
 * Each tab sets a block's own source file, the one the registry ships, beside the block running,
 * so what you read is exactly what you would install. The home page went with the loadout
 * screen; this is one of the two it was weighed against.
 */

export const generateMetadata = metadataFor("/examples/landing-split");

const blocks = [
  { slug: "title-screen", name: "Title screen" },
  { slug: "hud", name: "HUD" },
  { slug: "loadout", name: "Loadout" },
  { slug: "leaderboard", name: "Leaderboard" },
  { slug: "settings-menu", name: "Settings menu" },
];

const rules = [
  {
    title: { en: "Cut, never rounded", zh: "只切角，不倒圆" },
    text: {
      en: "Every block is a slab with an edge cut on one slant. Slabs set side by side nest into each other.",
      zh: "每一块都是斜切块，边缘按同一角度斜切；并排放置时，彼此嵌合。",
    },
  },
  {
    title: { en: "Lifted by outline", zh: "以描边分层" },
    text: {
      en: "No shadows. Thick ink outlines and a quiet second line do the work, and a yellow frame marks focus.",
      zh: "不用阴影。层次由墨黑粗描边和一道暗色副线撑起，焦点由黄色焦点框标出。",
    },
  },
  {
    title: { en: "Yours once installed", zh: "安装后归你所有" },
    text: {
      en: "shadcn copies each file into your project. Change anything; nothing updates it behind your back.",
      zh: "shadcn 把每个文件复制进你的项目。文件随你修改，也不会在你不知情时被自动更新。",
    },
  },
];

export default async function LandingSplit({ params }: LangProps) {
  await enter(params);
  const sources = blocks.map((block) => ({
    ...block,
    code: (
      <CodeBlock
        title={`${block.slug}.tsx`}
        code={readFileSync(
          join(process.cwd(), "src/components/blocks", `${block.slug}.tsx`),
          "utf8",
        ).replace(/^"use client";\n+/, "")}
      />
    ),
  }));
  return (
    <div className="min-h-svh overflow-x-clip bg-zero-ground bg-(image:--zero-hatch) text-zero-text">
      <JsonLd data={exampleGraph("/examples/landing-split")} />
      <SiteHeader />
      <main>
        <section className="mx-auto grid max-w-[90rem] gap-12 px-4 pt-14 pb-24 sm:px-8">
          <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-[auto_minmax(0,1fr)_auto]">
            <h1 className="tilt origin-left font-black font-zero text-[clamp(3rem,6vw,5rem)] italic leading-[0.92]">
              {pick({
                en: (
                  <>
                    Cut on
                    <br />
                    <span className="text-zero-accent">the slant.</span>
                  </>
                ),
                zh: (
                  <>
                    一切
                    <br />
                    <span className="text-zero-accent">皆斜切。</span>
                  </>
                ),
              })}
            </h1>
            <p className="max-w-lg font-medium text-zero-md text-zero-text-2 leading-relaxed">
              {pick({
                en: "On the left, the file you install; on the right, that file running. Pick a block, read its source, then use it.",
                zh: "左边是要安装的文件，右边是这份文件运行起来的样子。选一个代码块，先看源码，再动手试用。",
              })}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={link("/docs")} className={buttonVariants()}>
                {pick({ en: "Get started", zh: "快速开始" })}
                <ArrowRightIcon />
              </Link>
              <Link
                href={link("/examples")}
                className={buttonVariants({ variant: "secondary" })}
              >
                {pick({ en: "All examples", zh: "全部示例应用" })}
              </Link>
            </div>
          </div>
          <SplitStage sources={sources} />
        </section>

        <section className="bg-zero-void">
          <div className="mx-auto grid max-w-[90rem] gap-16 px-4 py-20 sm:px-8">
            <dl className="grid gap-x-10 gap-y-8 md:grid-cols-3">
              {rules.map(({ title, text }) => (
                <div key={title.en} className="grid content-start gap-2">
                  <dt className="flex items-center gap-2.5 font-black font-zero text-zero-lg italic before:h-[0.9em] before:w-[0.4em] before:-skew-x-(--zero-slant) before:bg-zero-accent">
                    {pick(title)}
                  </dt>
                  <dd className="max-w-sm font-medium text-zero-sm text-zero-text-2 leading-relaxed">
                    {pick(text)}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="grid items-center gap-8 border-zero-line border-t-(length:--zero-stroke-thin) pt-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <h2 className="break-keep font-black font-zero text-zero-2xl italic">
                {pick({
                  en: "Two commands. Then the code is yours.",
                  zh: "两条命令，代码就归你了。",
                })}
              </h2>
              <CodeBlock
                lang="bash"
                title="terminal"
                className="w-full min-w-0"
                code={`pnpm dlx shadcn@latest registry add @zzzui=${REGISTRY_URL}
pnpm dlx shadcn@latest add @zzzui/title-screen`}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
