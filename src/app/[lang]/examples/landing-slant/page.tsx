import Link from "next/link";
import type { ReactNode } from "react";
import { SiteHeader } from "@/app/[lang]/_site/site-header";
import { Hud } from "@/components/blocks/hud";
import { Leaderboard } from "@/components/blocks/leaderboard";
import { PauseMenu } from "@/components/blocks/pause-menu";
import { buttonVariants } from "@/components/zero/button";
import { ArrowRightIcon } from "@/components/zero/icons";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { REGISTRY_URL } from "@/lib/site";
import { exampleGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { CodeBlock } from "../../docs/_components/code-block";
import { SlantHero } from "./_components/slant-hero";

/*
 * Another way to lay out zzzUI's home page, kept as an example: the mechanism first (one angle,
 * on a slider that re-cuts the page), then three blocks each on a screen of its own, then the
 * install. The home page itself went with the loadout screen; this is the one it was weighed
 * against.
 */

export const generateMetadata = metadataFor("/examples/landing-slant");

const install = `pnpm dlx shadcn@latest registry add @zzzui=${REGISTRY_URL}
pnpm dlx shadcn@latest add @zzzui/hud`;

function Scene({
  name,
  href,
  line,
  children,
}: {
  name: string;
  href: string;
  line: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-6 border-zero-line border-t-(length:--zero-stroke-thin) pt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
        <h2 className="font-black font-zero text-zero-2xl italic">{name}</h2>
        <p className="max-w-xl font-medium text-zero-md text-zero-text-2">
          {line}{" "}
          <Link
            href={link(href)}
            className="inline-flex items-center gap-1 font-bold font-zero text-zero-text italic underline decoration-zero-line decoration-2 underline-offset-4 outline-none hover:text-zero-accent focus-visible:text-zero-focus"
          >
            {pick({ en: "Docs", zh: "文档" })}
            <ArrowRightIcon className="size-4" />
          </Link>
        </p>
      </div>
      <div className="grid justify-items-center">{children}</div>
    </section>
  );
}

export default async function LandingSlant({ params }: LangProps) {
  await enter(params);
  return (
    <div
      data-slant-root
      className="min-h-svh overflow-x-clip bg-zero-ground bg-(image:--zero-hatch) text-zero-text"
    >
      <JsonLd data={exampleGraph("/examples/landing-slant")} />
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-[90rem] px-4 pt-14 pb-20 sm:px-8">
          <SlantHero
            lead={
              <div className="grid justify-items-start gap-6">
                <h1 className="tilt origin-left font-black font-zero text-[clamp(3rem,7vw,6rem)] italic leading-[0.92]">
                  {pick({
                    en: (
                      <>
                        Cut on{" "}
                        <span className="text-zero-accent">the slant.</span>
                      </>
                    ),
                    zh: (
                      <>
                        一切<span className="text-zero-accent">皆斜切。</span>
                      </>
                    ),
                  })}
                </h1>
                <p className="max-w-xl font-medium text-zero-lg text-zero-text-2 leading-relaxed">
                  {pick({
                    en: "One token sets the angle of every cut. Drag the slider: every slab on this page, the menus below included, re-cuts with its outline still even.",
                    zh: "一个设计 token，决定每一处切角的角度。拖动滑杆，本页的斜切块都会随之改变切角，下方的菜单也不例外；切角变了，描边依然粗细均匀。",
                  })}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={link("/docs")}
                    className={buttonVariants({ size: "lg" })}
                  >
                    {pick({ en: "Get started", zh: "快速开始" })}
                    <ArrowRightIcon />
                  </Link>
                  <Link
                    href={link("/examples")}
                    className={buttonVariants({
                      size: "lg",
                      variant: "secondary",
                    })}
                  >
                    {pick({ en: "All examples", zh: "全部示例应用" })}
                  </Link>
                </div>
              </div>
            }
          />
        </section>

        <div className="mx-auto grid max-w-[90rem] gap-20 px-4 pb-24 sm:px-8">
          <Scene
            name="HUD"
            href="/docs/blocks/hud"
            line={pick({
              en: "Use the hotbar: the kit patches the hull, the flare and the key finish the shift.",
              zh: "快捷栏可直接使用：维修包修补船体，信号弹与钥匙用于完成本次轮班。",
            })}
          >
            <Hud />
          </Scene>
          <Scene
            name="Pause menu"
            href="/docs/blocks/pause-menu"
            line={pick({
              en: "Esc pauses and resumes; abandoning the run has to be held.",
              zh: "按 Esc 暂停或继续；放弃本局需按住确认。",
            })}
          >
            <PauseMenu />
          </Scene>
          <Scene
            name="Leaderboard"
            href="/docs/blocks/leaderboard"
            line={pick({
              en: "Switch the period; the top three wear their rarity, your own row stays in sight.",
              zh: "可切换统计周期；前三名按稀有度着色，自己所在的行始终可见。",
            })}
          >
            <Leaderboard />
          </Scene>
        </div>

        <section className="bg-zero-void">
          <div className="mx-auto grid max-w-[90rem] items-center gap-10 px-4 py-20 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="grid justify-items-start gap-5">
              <h2 className="break-keep font-black font-zero text-zero-2xl italic">
                {pick({
                  en: "Two commands. Then the code is yours.",
                  zh: "两条命令，代码就归你了。",
                })}
              </h2>
              <Link href={link("/docs")} className={buttonVariants()}>
                {pick({ en: "Get started", zh: "快速开始" })}
                <ArrowRightIcon />
              </Link>
            </div>
            <CodeBlock
              lang="bash"
              title="terminal"
              className="w-full min-w-0"
              code={install}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
