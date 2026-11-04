import Link from "next/link";
import type { ReactNode } from "react";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { docGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { CodeBlock } from "../_components/code-block";
import { Demo } from "../_components/demo";
import {
  DocHeader,
  DocSection,
  type PropRow,
  PropsTable,
  Prose,
} from "../_components/doc";
import TypographyLabels from "../_demos/typography-labels";
import TypographyTilt from "../_demos/typography-tilt";

export const generateMetadata = metadataFor("/docs/typography");

/*
 * Sizes, line heights, heights and weights are the ones tokens.css and type.css state. Every
 * sample is set with the real classes (literal strings, so Tailwind sees them).
 */

const scale = [
  {
    name: "xs",
    size: "0.75rem",
    px: 12,
    lh: "1rem (16px)",
    sample: "text-zero-xs",
  },
  {
    name: "sm",
    size: "0.8125rem",
    px: 13,
    lh: "1.125rem (18px)",
    sample: "text-zero-sm",
  },
  {
    name: "md",
    size: "0.9375rem",
    px: 15,
    lh: "1.25rem (20px)",
    sample: "text-zero-md",
  },
  {
    name: "lg",
    size: "1.1875rem",
    px: 19,
    lh: "1.5rem (24px)",
    sample: "text-zero-lg",
  },
  { name: "xl", size: "1.625rem", px: 26, lh: "1.1", sample: "text-zero-xl" },
  { name: "2xl", size: "2.5rem", px: 40, lh: "1", sample: "text-zero-2xl" },
  { name: "3xl", size: "4rem", px: 64, lh: "0.9", sample: "text-zero-3xl" },
] as const;

const heights = [
  {
    name: "sm",
    size: "2rem",
    px: 32,
    slab: "[--slab-h:var(--height-zero-sm)] text-zero-sm",
  },
  {
    name: "md",
    size: "2.5rem",
    px: 40,
    slab: "[--slab-h:var(--height-zero-md)] text-zero-md",
  },
  {
    name: "lg",
    size: "3.25rem",
    px: 52,
    slab: "[--slab-h:var(--height-zero-lg)] text-zero-lg",
  },
] as const;

const strokes = [
  {
    name: "--zero-stroke-thin",
    px: "2px",
    box: "border-(length:--zero-stroke-thin)",
  },
  { name: "--zero-stroke", px: "3px", box: "border-(length:--zero-stroke)" },
  {
    name: "--zero-stroke-thick",
    px: "4px",
    box: "border-(length:--zero-stroke-thick)",
  },
] as const;

const italic = `const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  style: ["normal", "italic"],
});`;

const chineseLayout = `import { Noto_Sans_SC } from "next/font/google";

const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sc",
  weight: ["500", "700", "900"],
  preload: false,
  display: "swap",
});

// on <html>, for the Chinese pages only
<html lang="zh-CN" className={notoSansSC.variable}>`;

const chineseCss = `:root:lang(zh-CN) {
  --font-zero:
    var(--font-montserrat), var(--font-noto-sc), ui-sans-serif, system-ui,
    sans-serif;
  --font-zero-text:
    var(--font-outfit), var(--font-noto-sc), ui-sans-serif, system-ui,
    sans-serif;
}`;

const cnCode = `import { cn } from "@/lib/zero/cn";

// the colour passed in keeps the size: cn knows text-zero-md is a size
cn("font-zero text-zero-md", "text-zero-text-2");`;

export default async function TypographyPage({ params }: LangProps) {
  const lang = await enter(params);
  const tokenRows: PropRow[] = [
    {
      name: "--font-zero",
      type: "font-family",
      default: "Montserrat",
      description: pick({
        en: "The display face: font-zero.",
        zh: "展示字体，对应 font-zero。",
      }),
    },
    {
      name: "--font-zero-text",
      type: "font-family",
      default: "Outfit",
      description: pick({
        en: "The text face: font-zero-text.",
        zh: "正文字体，对应 font-zero-text。",
      }),
    },
    {
      name: "--zero-tilt",
      type: "angle",
      default: "-6deg",
      description: pick({
        en: "How far the tilt utility rotates display lettering.",
        zh: "tilt 工具类旋转展示性文字的角度。",
      }),
    },
    {
      name: "--zero-slant",
      type: "angle",
      default: "14deg",
      description: pick({
        en: "The angle of every slanted cut, set to sit with Montserrat's italic. The italic keeps its own angle whatever this is.",
        zh: "所有斜切的角度，设定为与 Montserrat 的斜体协调。无论它取何值，斜体都保持字体自身的角度。",
      }),
    },
  ];

  return (
    <>
      <JsonLd data={docGraph("/docs/typography")} />
      <DocHeader
        title={pick({ en: "Typography", zh: "排版" })}
        lead={pick({
          en: "Two faces carry zzzUI: Montserrat, heavy and italic, for everything that leans, and Outfit, upright, for what is read or typed. Around them sit a type scale of seven sizes, three control heights, three outline weights and the tilt for big display lettering.",
          zh: "zzzUI 以两种字体为主：粗重、倾斜的 Montserrat 用于所有倾斜的文字，正体的 Outfit 用于供阅读和输入的文字。与之配套的还有七级字号阶梯、三档控件高度、三档描边粗细，以及用于大号展示性文字的倾斜。",
        })}
      />

      <DocSection id="faces" title={pick({ en: "The faces", zh: "字体" })}>
        <Prose>
          {pick({
            en: (
              <p>
                The library ships two faces. This site adds two more of its own:
                a mono face for code, and a Chinese face for the Chinese pages.
              </p>
            ),
            zh: (
              <p>
                组件库本身提供两种字体。本站另外添加了两种：代码用的等宽字体，以及中文页面用的中文字体。
              </p>
            ),
          })}
        </Prose>
        <ul className="grid gap-3 sm:grid-cols-2">
          <Face
            name="Montserrat"
            token="font-zero · --font-zero"
            role={pick({
              en: "The display face: labels, buttons, tabs, headings, at 700 to 900 and italic. Variable weight, with a true italic.",
              zh: "展示字体：标签、按钮、标签页、标题，字重 700 至 900，斜体。可变字重，带真正的斜体。",
            })}
          >
            <span className="font-black font-zero text-zero-xl italic">
              Accept job
            </span>
          </Face>
          <Face
            name="Outfit"
            token="font-zero-text · --font-zero-text"
            role={pick({
              en: "The text face: running text, descriptions, the values typed into inputs. It has no italic, so it is always upright.",
              zh: "正文字体：正文、说明文字、输入框中输入的值。它没有斜体，因此始终保持正体。",
            })}
          >
            <span className="font-medium font-zero-text text-zero-md text-zero-text-2">
              Two crates for the canal gate, before 22:00.
            </span>
          </Face>
          <Face
            name="Martian Mono"
            token="font-mono"
            role={pick({
              en: "Code on this site: wide and geometric, so it sits with Montserrat's width. The site's choice, not part of the library.",
              zh: "本站的代码字体：字形宽而几何化，与 Montserrat 的字宽相称。这是本站的选择，不属于组件库。",
            })}
          >
            <span className="font-mono text-zero-sm text-zero-text">
              --slab-h: var(--height-zero-md);
            </span>
          </Face>
          <Face
            name="Noto Sans SC"
            token=":lang(zh-CN)"
            role={pick({
              en: "The Chinese pages' face, at 500, 700 and 900, after the Latin faces in both stacks. Loaded on the Chinese pages only.",
              zh: "中文页面的字体，字重 500、700 和 900，排在两套字体栈中的拉丁字体之后。仅在中文页面加载。",
            })}
          >
            {lang === "zh" ? (
              <span className="font-black font-zero text-zero-xl italic">
                接受委托
              </span>
            ) : (
              <span className="font-medium font-zero-text text-zero-sm text-zero-text-3">
                Shown on the Chinese version of this page.
              </span>
            )}
          </Face>
        </ul>
        <PropsTable
          part={pick({ en: "Type tokens", zh: "排版相关的设计 token" })}
          rows={tokenRows}
        />
      </DocSection>

      <DocSection
        id="install"
        title={pick({ en: "How the faces are installed", zh: "字体的安装" })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  The faces are registry items of their own, and the foundation
                  depends on both, so installing any component brings them:{" "}
                  <code>@zzzui/font</code> is Montserrat, behind{" "}
                  <code>--font-montserrat</code>, and{" "}
                  <code>@zzzui/font-text</code> is Outfit, behind{" "}
                  <code>--font-outfit</code>. Both come from Google Fonts.{" "}
                  <code>--font-zero</code> and <code>--font-zero-text</code>{" "}
                  read those variables first, then the family by name, then the
                  system's sans.
                </p>
                <p>
                  One gap: shadcn's font item cannot ask for italics, so until
                  you ask for Montserrat's real italic where your layout loads
                  it, the browser draws a slanted copy of the upright. The
                  install message says so, and so does{" "}
                  <Link href={link("/docs#italic")}>Getting started</Link>.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  两种字体各自是独立的 registry
                  条目，地基依赖这两个条目，因此安装任意组件时都会一并安装：
                  <code>@zzzui/font</code> 是 Montserrat，对应变量{" "}
                  <code>--font-montserrat</code>；<code>@zzzui/font-text</code>{" "}
                  是 Outfit，对应变量 <code>--font-outfit</code>。两者都来自
                  Google Fonts。<code>--font-zero</code> 与{" "}
                  <code>--font-zero-text</code>{" "}
                  先读取这两个变量，其次按字体名查找，最后回退到系统的无衬线字体。
                </p>
                <p>
                  有一处需要手动补上：shadcn
                  的字体条目无法要求加载斜体，因此在布局加载 Montserrat
                  的地方显式加入真正的斜体之前，斜体都由浏览器把正体倾斜来模拟。安装时的提示信息和
                  <Link href={link("/docs#italic")}>快速开始</Link>
                  都提到了这一点。
                </p>
              </>
            ),
          })}
        </Prose>
        <CodeBlock code={italic} title="app/layout.tsx" />
        <Prose>
          {pick({
            en: (
              <p>
                Montserrat and Outfit carry no Chinese glyphs, and the systems'
                own faces stop short of the black weight the display face is set
                in. This site's Chinese pages therefore load Noto Sans SC, which
                Google serves in unicode-range slices, so a page downloads only
                the slices holding its characters. It goes on{" "}
                <code>&lt;html&gt;</code> for Chinese only and joins both stacks
                after the Latin face. The registry's foundation leaves it out;
                to do the same in your project:
              </p>
            ),
            zh: (
              <p>
                Montserrat 和 Outfit
                都不含中文字形，而系统自带的中文字体又缺少展示字体所用的特粗字重。因此本站的中文页面加载
                Noto Sans SC。Google 按 unicode-range
                分片提供这款字体，页面只下载包含其所用字符的分片。它只在中文页面添加到{" "}
                <code>&lt;html&gt;</code>{" "}
                上，并排在两套字体栈中的拉丁字体之后。registry
                的地基不包含它；要在自己的项目中照做：
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={chineseLayout} title="app/layout.tsx" />
        <CodeBlock code={chineseCss} lang="css" title="globals.css" />
      </DocSection>

      <DocSection
        id="scale"
        title={pick({ en: "The type scale", zh: "字号阶梯" })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  Seven sizes, each with its own line height, so{" "}
                  <code>text-zero-md</code> sets both. Controls take{" "}
                  <code>sm</code>, <code>md</code> or <code>lg</code> with their
                  size; these docs set section headings in <code>xl</code> and
                  page titles in <code>2xl</code>; the large sizes have tight
                  line heights, for lettering set in a line or two.
                </p>
                <p>
                  Merge classes with <code>cn</code> from{" "}
                  <code>@/lib/zero/cn</code>, which knows these sizes. A plain{" "}
                  <code>cn</code> reads <code>text-zero-md</code> as a colour,
                  so a text colour passed in would remove the size.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  共七级字号，每级都带有各自的行高，因此{" "}
                  <code>text-zero-md</code> 会同时设置字号和行高。控件按尺寸使用{" "}
                  <code>sm</code>、<code>md</code> 或 <code>lg</code>
                  ；本文档的章节标题用 <code>xl</code>，页面标题用{" "}
                  <code>2xl</code>
                  。大字号的行高较紧，适合一两行的展示性文字。
                </p>
                <p>
                  合并类名时，请使用 <code>@/lib/zero/cn</code> 中的{" "}
                  <code>cn</code>，它能识别这些字号。普通的 <code>cn</code> 会把{" "}
                  <code>text-zero-md</code>{" "}
                  当作文字颜色，传入的文字颜色便会把字号覆盖掉。
                </p>
              </>
            ),
          })}
        </Prose>
        <section
          aria-label={pick({ en: "The type scale", zh: "字号阶梯" })}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region must be reachable from the keyboard
          tabIndex={0}
          className="overflow-x-auto rounded-zero-box border-(length:--zero-stroke-thin) border-zero-line outline-none focus-visible:outline-solid focus-visible:outline-(length:--zero-stroke-thin) focus-visible:outline-zero-focus focus-visible:-outline-offset-2"
        >
          <table className="w-full min-w-[40rem] border-collapse text-left text-zero-sm">
            <thead className="bg-zero-void font-bold font-zero text-zero-text-3 text-zero-xs uppercase italic tracking-[0.08em]">
              <tr>
                <th className="px-4 py-2.5">
                  {pick({ en: "Class", zh: "类名" })}
                </th>
                <th className="px-4 py-2.5">
                  {pick({ en: "Size", zh: "字号" })}
                </th>
                <th className="px-4 py-2.5">
                  {pick({ en: "Line height", zh: "行高" })}
                </th>
                <th className="px-4 py-2.5">
                  {pick({ en: "Sample", zh: "示例" })}
                </th>
              </tr>
            </thead>
            <tbody>
              {scale.map((step) => (
                <tr
                  key={step.name}
                  className="border-zero-line border-t-(length:--zero-stroke-thin) align-middle"
                >
                  <td className="whitespace-nowrap px-4 py-3 font-bold font-mono text-zero-accent">
                    {step.sample}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-zero-text-2">
                    {step.size} ({step.px}px)
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-zero-text-2">
                    {step.lh}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`block whitespace-nowrap font-black font-zero italic ${step.sample}`}
                    >
                      Tower 9
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <CodeBlock code={cnCode} />
      </DocSection>

      <DocSection
        id="labels"
        title={pick({ en: "Labels in black italic", zh: "粗斜体的标签" })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  Everything that leans is the display face, heavy and italic:
                  buttons at 800 (<code>font-extrabold</code>), large buttons,
                  badges and headings at 900 (<code>font-black</code>), field
                  labels at 700 (<code>font-bold</code>). Badges are also set in
                  capitals with a little tracking.
                </p>
                <p>
                  What is read or typed is the text face, upright: running text
                  and descriptions at 500 (<code>font-medium</code>), the value
                  in an input at 600 (<code>font-semibold</code>). Placeholders
                  are upright too: the text face has no italic, and zzzUI never
                  lets the browser fake one.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  所有倾斜的文字都用展示字体，粗重且为斜体：按钮字重 800（
                  <code>font-extrabold</code>
                  ），大号按钮、徽章和标题字重 900（<code>font-black</code>
                  ），字段标签字重 700（<code>font-bold</code>
                  ）。徽章还使用全大写，并略微加宽字距。
                </p>
                <p>
                  供阅读和输入的文字用正文字体，保持正体：正文与说明文字字重
                  500（<code>font-medium</code>），输入框中的值字重 600（
                  <code>font-semibold</code>
                  ）。占位文字同样是正体：正文字体没有斜体，zzzUI
                  也从不让浏览器模拟斜体。
                </p>
              </>
            ),
          })}
        </Prose>
        <Demo
          file="typography-labels"
          title={pick({
            en: "A job card: what leans, what is read",
            zh: "一张委托卡片：倾斜的文字与供阅读的文字",
          })}
        >
          <TypographyLabels />
        </Demo>
      </DocSection>

      <DocSection
        id="heights"
        title={pick({ en: "Control heights", zh: "控件高度" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                Every slab is sized by its height, and the cut on its slanted
                edge follows from it: height × tan(slant). Buttons, inputs and
                the other sized controls take one of three, each with the type
                size of the same name. Read them as <code>h-zero-md</code>, or
                hand one to a slab of your own as{" "}
                <code>[--slab-h:var(--height-zero-md)]</code>.
              </p>
            ),
            zh: (
              <p>
                每个斜切块都以高度定尺寸，斜切边的切角宽度由高度算出：高度 ×
                tan(斜切角度)。按钮、输入框等提供尺寸选项的控件使用这三档高度之一，并搭配同名的字号。使用时写作{" "}
                <code>h-zero-md</code>，或在自定义斜切块上写作{" "}
                <code>[--slab-h:var(--height-zero-md)]</code>。
              </p>
            ),
          })}
        </Prose>
        <ul className="grid gap-3">
          {heights.map((height) => (
            <li
              key={height.name}
              className="flex flex-wrap items-center justify-between gap-4 rounded-zero-box border-(length:--zero-stroke-thin) border-zero-line bg-zero-void px-4 py-3"
            >
              <span className="grid gap-0.5">
                <span className="font-bold font-mono text-zero-accent text-zero-sm">
                  --height-zero-{height.name}
                </span>
                <span className="font-mono text-[0.7rem] text-zero-text-3">
                  {height.size} ({height.px}px) · text-zero-{height.name}
                </span>
              </span>
              <span
                aria-hidden
                className={`slab inline-flex items-center font-extrabold font-zero italic ${height.slab}`}
              >
                Accept job
              </span>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection
        id="outlines"
        title={pick({ en: "Outline weights", zh: "描边粗细" })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  Three weights, on <code>:root</code> rather than in Tailwind's
                  theme, so there is no utility of their own: use them as{" "}
                  <code>border-(length:--zero-stroke-thin)</code>, or as a
                  slab's <code>--slab-o</code>.
                </p>
                <ul>
                  <li>
                    <code>--zero-stroke-thin</code>: dividers, tables, code
                    blocks, a panel's quiet outer line, a badge's outline, the
                    ink gap inside the focus frame.
                  </li>
                  <li>
                    <code>--zero-stroke</code>: a slab's outline by default, and
                    a panel's ink border.
                  </li>
                  <li>
                    <code>--zero-stroke-thick</code>: marks that carry meaning,
                    such as a card's rarity edge.
                  </li>
                </ul>
              </>
            ),
            zh: (
              <>
                <p>
                  三档粗细定义在 <code>:root</code> 上，不在 Tailwind
                  的主题中，因此没有对应的专用工具类：使用时写作{" "}
                  <code>border-(length:--zero-stroke-thin)</code>
                  ，或作为斜切块的 <code>--slab-o</code>。
                </p>
                <ul>
                  <li>
                    <code>--zero-stroke-thin</code>
                    ：分隔线、表格、代码区、面板外侧的暗灰色细线、徽章的描边，以及焦点框内侧的墨黑间隙。
                  </li>
                  <li>
                    <code>--zero-stroke</code>
                    ：斜切块的默认描边，以及面板的墨黑边框。
                  </li>
                  <li>
                    <code>--zero-stroke-thick</code>
                    ：承载含义的标记，例如卡片顶边的稀有度色条。
                  </li>
                </ul>
              </>
            ),
          })}
        </Prose>
        <ul className="grid gap-3 sm:grid-cols-3">
          {strokes.map((stroke) => (
            <li
              key={stroke.name}
              className={`grid gap-1 rounded-zero-box border-zero-text-2 bg-zero-void px-4 py-4 ${stroke.box}`}
            >
              <span className="font-bold font-mono text-zero-accent text-zero-sm">
                {stroke.name}
              </span>
              <span className="font-mono text-[0.7rem] text-zero-text-3">
                {stroke.px}
              </span>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection id="tilt" title={pick({ en: "Tilt", zh: "倾斜" })}>
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  Big display lettering can be rotated as well as italic. The{" "}
                  <code>tilt</code> utility rotates it by{" "}
                  <code>--zero-tilt</code> (−6°), turning on its left end, and
                  makes it as wide as its text. Rotating lifts the right end by
                  the width × sin(tilt), so <code>tilt</code> keeps exactly that
                  much room above the lettering, rounded up to whole pixels: the
                  right end rises into it and never past the heading's own top.
                </p>
                <p>
                  <strong>
                    Only for short display lettering whose length is known
                  </strong>
                  : a logo, a hero line, a game's name, a cut-in. A heading that
                  carries content, such as a dialog's, a sheet's, a page's or a
                  block's title, stays level: black, italic, no rotation.
                  However much room is kept, a long title that wraps and leans
                  reads as a mess.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  大号展示性文字除了斜体，还可以旋转。<code>tilt</code>{" "}
                  工具类以左端为轴，把文字旋转 <code>--zero-tilt</code>
                  （−6°），并让元素宽度与文字等宽。旋转会使右端抬高「宽度 ×
                  sin(倾斜角)」，因此 <code>tilt</code>{" "}
                  会在文字上方留出同样高度的空间，并向上取整到整像素：右端升入这段空间，不会越过标题自身的顶部。
                </p>
                <p>
                  <strong>只用于长度已知的简短展示性文字</strong>
                  ：标志、首屏标语、游戏名、Cut-in。承载内容的标题，例如对话框、Sheet、页面或代码块的标题，保持水平：特粗、斜体、不旋转。无论留出多少空间，换行后又倾斜的长标题都会显得杂乱。
                </p>
              </>
            ),
          })}
        </Prose>
        <Demo
          file="typography-tilt"
          title={pick({
            en: "Tilted lettering, a level heading",
            zh: "倾斜的展示性文字与水平的标题",
          })}
        >
          <TypographyTilt />
        </Demo>
      </DocSection>
    </>
  );
}

function Face({
  name,
  token,
  role,
  children,
}: {
  name: string;
  token: string;
  role: string;
  children: ReactNode;
}) {
  return (
    <li className="grid content-start gap-3 rounded-zero-box border-(length:--zero-stroke-thin) border-zero-line bg-zero-void p-4">
      <div className="grid min-h-16 place-items-start content-center overflow-hidden rounded-zero-box bg-zero-ground px-4 py-3">
        {children}
      </div>
      <div className="grid gap-1">
        <span className="font-black font-zero text-zero-md italic">{name}</span>
        <span className="font-mono text-[0.7rem] text-zero-text-3">
          {token}
        </span>
        <span className="font-medium font-zero-text text-zero-sm text-zero-text-2">
          {role}
        </span>
      </div>
    </li>
  );
}
