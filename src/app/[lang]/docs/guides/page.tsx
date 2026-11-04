import Link from "next/link";
import { ArrowRightIcon } from "@/components/zero/icons/arrow-right";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { docGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { DocHeader, DocSection } from "../_components/doc";

export const generateMetadata = metadataFor("/docs/guides");

const guides = [
  {
    href: "/docs/guides/game-settings-menu",
    title: {
      en: "Build a game settings menu in React",
      zh: "用 React 搭建游戏设置菜单",
    },
    line: {
      en: "Tabs, rows, apply, and a held reset.",
      zh: "标签页、设置行、应用更改，以及需按住确认的「恢复默认」。",
    },
  },
  {
    href: "/docs/guides/health-bar-damage-trail",
    title: {
      en: "A health bar that shows the size of a hit",
      zh: "带残影的血条：显示每次受击的伤害量",
    },
    line: {
      en: "The damage trail, with the Gauge or from scratch.",
      zh: "伤害残影的实现：使用 Gauge，或从零手写。",
    },
  },
  {
    href: "/docs/guides/accessibility",
    title: {
      en: "Accessibility in zzzUI",
      zh: "zzzUI 的无障碍设计",
    },
    line: {
      en: "What the components do, what is left to you, how it is checked.",
      zh: "组件替你做了什么、哪些需要你完成，以及如何检查。",
    },
  },
  {
    href: "/docs/guides/motion",
    title: { en: "Motion in zzzUI", zh: "zzzUI 的动效" },
    line: {
      en: "The timings, the named moves, reduced motion, your own.",
      zh: "时长与缓动、命名动效、「减少动态效果」，以及自定义动画。",
    },
  },
  {
    href: "/docs/guides/forms",
    title: {
      en: "Forms with zzzUI, react-hook-form and zod",
      zh: "用 zzzUI、react-hook-form 与 zod 构建表单",
    },
    line: {
      en: "Fields, validation, errors from the server.",
      zh: "字段、校验，以及服务端返回的错误。",
    },
  },
  {
    href: "/docs/guides/localization",
    title: {
      en: "Put zzzUI's components in another language",
      zh: "将 zzzUI 组件本地化为其他语言",
    },
    line: {
      en: "labels and label, numbers in sentences, fonts.",
      zh: "labels 与 label、句子中的数字，以及字体。",
    },
  },
  {
    href: "/docs/guides/composition",
    title: {
      en: "Compose zzzUI components with render",
      zh: "用 render 组合 zzzUI 组件",
    },
    line: {
      en: "A Button that is a link, your router in a Sidebar.",
      zh: "把 Button 渲染成链接，在 Sidebar 中使用路由库。",
    },
  },
  {
    href: "/docs/guides/theme-tokens",
    title: {
      en: "Theme zzzUI with its tokens",
      zh: "用设计 token 定制 zzzUI 主题",
    },
    line: {
      en: "One slant, one accent, the timings.",
      zh: "一个斜切角度、一种强调色，以及各档动效时长。",
    },
  },
];

export default async function GuidesPage({ params }: LangProps) {
  await enter(params);
  return (
    <>
      <JsonLd data={docGraph("/docs/guides")} />
      <DocHeader
        title={pick({ en: "Guides", zh: "指南" })}
        lead={pick({
          en: "How to build game screens with zzzUI and shadcn, how its effects work, and how to make it your own: longer reads that explain the why, with code you can lift.",
          zh: "用 React 搭建游戏 UI 的系列教程：如何用 zzzUI 和 shadcn 做出游戏界面，各类效果如何实现，以及如何定制成自己的风格。每篇都讲清做法背后的原因，并附可直接复用的代码。",
        })}
      />
      <DocSection id="list" title={pick({ en: "The guides", zh: "全部指南" })}>
        <ul className="grid gap-3">
          {guides.map((guide) => (
            <li key={guide.href}>
              <Link
                href={link(guide.href)}
                className="group grid gap-1 rounded-zero-box border-(length:--zero-stroke-thin) border-zero-line bg-zero-void px-5 py-4 outline-none transition-colors duration-(--zero-dur-fast) hover:border-zero-accent focus-visible:outline-solid focus-visible:outline-(length:--zero-stroke-thin) focus-visible:outline-zero-focus focus-visible:outline-offset-2"
              >
                <span className="flex items-center justify-between gap-4 font-black font-zero text-zero-lg italic">
                  {pick(guide.title)}
                  <ArrowRightIcon className="shrink-0 text-zero-text-3 transition-colors group-hover:text-zero-accent" />
                </span>
                <span className="font-medium font-zero-text text-zero-sm text-zero-text-2">
                  {pick(guide.line)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </DocSection>
    </>
  );
}
