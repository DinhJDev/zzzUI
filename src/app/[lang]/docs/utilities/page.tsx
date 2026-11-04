import Link from "next/link";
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
import UtilitiesOwn from "../_demos/utilities-own";

export const generateMetadata = metadataFor("/docs/utilities");

const slab = `<span className="slab slab-cut-both [--slab-h:var(--height-zero-md)] [--slab-fill:var(--color-zero-accent)] [--slab-ink:var(--color-zero-ink)]">
  Rush delivery
</span>`;

export default async function UtilitiesPage({ params }: LangProps) {
  await enter(params);
  const slabInputs: PropRow[] = [
    {
      name: "--slab-h",
      type: "length",
      description: pick({
        en: "Height, required. The cut is the height × tan(slant).",
        zh: "高度，必填。切角宽度为高度 × tan(斜切角度)。",
      }),
    },
    {
      name: "--slab-fill",
      type: "color",
      default: "--color-zero-raised",
      description: pick({ en: "The fill.", zh: "填充色。" }),
    },
    {
      name: "--slab-line",
      type: "color",
      default: "--color-zero-ink",
      description: pick({ en: "The outline's colour.", zh: "描边颜色。" }),
    },
    {
      name: "--slab-ink",
      type: "color",
      default: "--color-zero-text",
      description: pick({ en: "The text colour.", zh: "文字颜色。" }),
    },
    {
      name: "--slab-o",
      type: "length",
      default: "--zero-stroke",
      description: pick({ en: "The outline's weight.", zh: "描边粗细。" }),
    },
    {
      name: "--slab-gap / --slab-gap-fill",
      type: "length / color",
      default: "0 / transparent",
      description: pick({
        en: "A gap between outline and fill, and its colour: the focus frame opens one in ink.",
        zh: "描边与填充之间的间隙及其颜色；焦点框就是用墨黑间隙画出来的。",
      }),
    },
    {
      name: "--slab-px",
      type: "length",
      default: "1rem",
      description: pick({
        en: "Inline padding, before the cut is added.",
        zh: "水平内边距，不含切角部分。",
      }),
    },
    {
      name: "--slab-hatch",
      type: "image",
      default: "none",
      description: pick({
        en: "A texture over the fill, such as var(--zero-hatch).",
        zh: "叠在填充色上的纹理，例如 var(--zero-hatch)。",
      }),
    },
    {
      name: "--slab-r",
      type: "length",
      default: "--zero-radius",
      description: pick({
        en: "Corner radius under a rounded corner preset; a slab inside a track takes the track's less its inset.",
        zh: "圆角预设下的圆角半径；嵌在轨道里的斜切块取轨道的半径减去内边距。",
      }),
    },
  ];
  const others: PropRow[] = [
    {
      name: "slab-cut-start / -end / -both / -none",
      type: "utility",
      default: "end",
      description: pick({
        en: "Which edges of a slab are cut on the slant.",
        zh: "指定斜切块斜切哪一端：起始端、末端、两端或不斜切。",
      }),
    },
    {
      name: "panel",
      type: "utility",
      description: pick({
        en: "What floats above the page: a thick ink border, a quiet line outside it, the surface with the hatching. Rounds by --zero-radius-box.",
        zh: "用于浮于页面之上的元素：墨黑粗边框、外侧一道暗灰色细线、带斜线纹理的面板色。圆角取 --zero-radius-box。",
      }),
    },
    {
      name: "pattern",
      type: "utility",
      description: pick({
        en: "Small shapes flowing slowly under a large dark area; data-zero-pattern picks the preset. The box needs a position.",
        zh: "在大块深色区域的底层缓慢流动的小图形；用 data-zero-pattern 选择预设。元素需要设置定位。",
      }),
    },
    {
      name: "tilt",
      type: "utility",
      description: pick({
        en: "Rotates short display lettering by --zero-tilt and keeps room above it. Never on a heading that carries content.",
        zh: "把简短的展示性文字按 --zero-tilt 旋转，并在上方留出空间。不要用在承载内容的标题上。",
      }),
    },
    {
      name: "sheen",
      type: "utility",
      description: pick({
        en: "A band of light crosses a slab once when it is pointed at.",
        zh: "指针指向斜切块时，一道高光扫过一次。",
      }),
    },
    {
      name: "live",
      type: "utility",
      description: pick({
        en: "Marks the active part of a group: under data-zero-live a sheen crosses it every few seconds.",
        zh: "标记一组中的激活项：开启 data-zero-live 后，每隔几秒有一道高光扫过。",
      }),
    },
    {
      name: "glint / glitch",
      type: "utility",
      description: pick({
        en: "A faint band dragged along a block while it waits (Skeleton); a few hard jumps of lettering, once.",
        zh: "等待加载时沿元素扫过的一道淡光（用于 Skeleton）；文字生硬地跳动几下，只播放一次。",
      }),
    },
    {
      name: "pop / fade / cut-in",
      type: "utility",
      description: pick({
        en: "Opening and closing what floats, driven by Base UI's data-starting-style and data-ending-style: grow from the trigger, fade, or wipe in on the slant.",
        zh: "弹出层的打开与关闭，由 Base UI 的 data-starting-style 和 data-ending-style 驱动：从触发器处展开、淡入淡出，或沿斜切方向划入。",
      }),
    },
    {
      name: "rounded-zero-control / rounded-zero-box",
      type: "utility",
      default: "0",
      description: pick({
        en: "The corner preset's radius for slabs and for boxes.",
        zh: "圆角预设下，斜切块与面板、卡片等容器各自的圆角半径。",
      }),
    },
    {
      name: "animate-zero-drift / -pulse",
      type: "utility",
      description: pick({
        en: "The hatching carried sideways for ever; something running low breathing.",
        zh: "斜线纹理持续横移；数值偏低时的呼吸式闪烁。",
      }),
    },
  ];

  return (
    <>
      <JsonLd data={docGraph("/docs/utilities")} />
      <DocHeader
        title={pick({ en: "Utilities", zh: "工具类" })}
        lead={pick({
          en: "The CSS utilities zzzUI's components are drawn with, for drawing your own in the same look: the slab, the panel, the pattern, the tilt and the motion ones. They come with the foundation, which every component installs.",
          zh: "zzzUI 组件所用的 CSS 工具类，可用来绘制同样风格的自定义组件：斜切块、面板、流动图案、倾斜文字以及各种动效。它们随地基提供，安装任何组件都会一并安装地基。",
        })}
      />
      <DocSection
        id="own"
        title={pick({ en: "Draw your own", zh: "绘制自定义组件" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                A slab is sized by its height and set up through custom
                properties on the element; everything else is ordinary Tailwind
                with zzzUI's tokens (<code>bg-zero-accent</code>,{" "}
                <code>h-zero-md</code>, <code>text-zero-sm</code>…). The tokens
                themselves are on{" "}
                <Link href={link("/docs/guides/theme-tokens")}>Theming</Link>.
              </p>
            ),
            zh: (
              <p>
                斜切块以高度定尺寸，通过元素上的自定义属性进行设置；其余部分就是普通的
                Tailwind 写法，配合 zzzUI 的设计 token（
                <code>bg-zero-accent</code>、<code>h-zero-md</code>、
                <code>text-zero-sm</code> 等）。设计 token 本身的说明见
                <Link href={link("/docs/guides/theme-tokens")}>主题</Link>。
              </p>
            ),
          })}
        </Prose>
        <Demo
          file="utilities-own"
          title={pick({
            en: "A slab, a panel, the pattern",
            zh: "斜切块、面板与流动图案",
          })}
        >
          <UtilitiesOwn />
        </Demo>
      </DocSection>
      <DocSection id="slab" title={pick({ en: "The slab", zh: "斜切块" })}>
        <Prose>
          {pick({
            en: (
              <p>
                zzzUI's basic shape: a flat block with an edge cut on the slant
                and a thick outline, drawn in three clipped layers so the
                outline stays even at any slant, weight or corner preset. Its
                inputs do not inherit, so a slab inside another starts from the
                defaults.
              </p>
            ),
            zh: (
              <p>
                zzzUI
                的基本形状：一端斜切、带粗描边的扁平块。它由三层裁切图层叠成，因此无论斜切角度、描边粗细或圆角预设如何变化，描边都保持均匀。这些输入属性不会继承，因此嵌在另一个斜切块里的斜切块从默认值开始。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={slab} />
        <PropsTable part="slab" rows={slabInputs} />
      </DocSection>
      <DocSection
        id="all"
        title={pick({ en: "All of them", zh: "全部工具类" })}
      >
        <PropsTable
          part={pick({ en: "Utilities", zh: "工具类" })}
          rows={others}
        />
      </DocSection>
    </>
  );
}
