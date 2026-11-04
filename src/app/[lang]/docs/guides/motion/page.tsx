import Link from "next/link";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { guideGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { CodeBlock } from "../../_components/code-block";
import { Demo } from "../../_components/demo";
import { DocHeader, DocSection, Prose } from "../../_components/doc";
import MotionMoves from "../../_demos/motion-moves";

export const generateMetadata = metadataFor("/docs/guides/motion");

type Timing = {
  css: string;
  js: string;
  value: string;
  use: { en: string; zh: string };
};

/** motion.css and motion.ts, side by side. */
const durations: Timing[] = [
  {
    css: "--zero-dur-instant",
    js: "duration.instant",
    value: "70ms",
    use: {
      en: "A slab going down under the pointer (press).",
      zh: "斜切块被按下（press）。",
    },
  },
  {
    css: "--zero-dur-fast",
    js: "duration.fast",
    value: "140ms",
    use: {
      en: "Colour changes on hover; anything leaving (dismiss).",
      zh: "悬停时的颜色变化；元素离场（dismiss）。",
    },
  },
  {
    css: "--zero-dur-base",
    js: "duration.base",
    value: "240ms",
    use: {
      en: "The release; a popup opening (reveal, pop); small moves.",
      zh: "松开后的回弹；弹出层展开（reveal、pop）；小幅位移。",
    },
  },
  {
    css: "--zero-dur-slow",
    js: "duration.slow",
    value: "420ms",
    use: {
      en: "The sheen, a number rolling (roll), a drawer sliding in. A change floating off a number takes twice this (float).",
      zh: "高光、数字滚动（roll）、Drawer 滑入。数字旁的变化量上浮消失（float）用时为它的两倍。",
    },
  },
  {
    css: "--zero-dur-loop",
    js: "duration.loop",
    value: "1600ms",
    use: {
      en: "One pass of a waiting loop: the sweep, the glint, the pulse. A spinner turns once in half of it.",
      zh: "等待类循环动画的一个周期：往返滑块、淡光、呼吸闪烁。Spinner 用一半的时长转一圈。",
    },
  },
  {
    css: "--zero-dur-glitch",
    js: "duration.glitch",
    value: "320ms",
    use: {
      en: "The glitch, played once.",
      zh: "故障效果，只播放一次。",
    },
  },
  {
    css: "--zero-dur-cut",
    js: "—",
    value: "= --zero-dur-slow",
    use: {
      en: "A cut-in's wipe in; the wipe out takes 0.6 of it.",
      zh: "Cut-in 横幅的划入；划出用时为它的 0.6 倍。",
    },
  },
  {
    css: "--zero-dur-hold",
    js: "duration.hold",
    value: "480ms",
    use: {
      en: "How long a gauge's trail waits before it shrinks to the new value.",
      zh: "数值条的残影收缩到新值之前的停留时长。",
    },
  },
  {
    css: "--zero-dur-draw",
    js: "duration.draw",
    value: "720ms",
    use: {
      en: "A chart's marks growing to their values (chartMotion).",
      zh: "图表的图形增长到各自的数值（chartMotion）。",
    },
  },
];

const easings: Timing[] = [
  {
    css: "--zero-ease-out",
    js: "ease.out",
    value: "cubic-bezier(0.2, 0.7, 0.2, 1)",
    use: {
      en: "Things arriving, and most transitions.",
      zh: "元素进入，以及大多数过渡。",
    },
  },
  {
    css: "--zero-ease-in",
    js: "ease.in",
    value: "cubic-bezier(0.5, 0, 0.75, 0)",
    use: { en: "Things leaving.", zh: "元素离场。" },
  },
  {
    css: "--zero-ease-in-out",
    js: "ease.inOut",
    value: "cubic-bezier(0.65, 0, 0.35, 1)",
    use: {
      en: "The waiting loops.",
      zh: "等待类循环动画。",
    },
  },
  {
    css: "--zero-ease-spring",
    js: "ease.spring",
    value: "cubic-bezier(0.34, 1.7, 0.5, 1)",
    use: {
      en: "The release: past its rest and back.",
      zh: "松开后的回弹：越过静止位置再弹回。",
    },
  },
  {
    css: "--zero-press-scale",
    js: "pressScale",
    value: "0.94",
    use: {
      en: "How far a pressed slab shrinks.",
      zh: "斜切块按下时缩小的比例。",
    },
  },
];

function TimingTable({ label, rows }: { label: string; rows: Timing[] }) {
  return (
    <section
      aria-label={label}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region must be reachable from the keyboard
      tabIndex={0}
      className="overflow-x-auto rounded-zero-box border-(length:--zero-stroke-thin) border-zero-line outline-none focus-visible:outline-solid focus-visible:outline-(length:--zero-stroke-thin) focus-visible:outline-zero-focus focus-visible:-outline-offset-2"
    >
      <table className="w-full min-w-[40rem] border-collapse text-left text-zero-sm">
        <thead className="bg-zero-void font-bold font-zero text-zero-text-3 text-zero-xs uppercase italic tracking-[0.08em]">
          <tr>
            <th className="px-4 py-2.5">CSS</th>
            <th className="px-4 py-2.5">
              {pick({ en: "JS (motion.ts)", zh: "JS（motion.ts）" })}
            </th>
            <th className="px-4 py-2.5">{pick({ en: "Value", zh: "取值" })}</th>
            <th className="px-4 py-2.5">{pick({ en: "For", zh: "用途" })}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.css}
              className="border-zero-line border-t-(length:--zero-stroke-thin) align-top"
            >
              <td className="px-4 py-3 font-bold font-mono text-zero-accent">
                {row.css}
              </td>
              <td className="px-4 py-3 font-mono text-zero-text-2">{row.js}</td>
              <td className="px-4 py-3 font-mono text-zero-text-2">
                {row.value}
              </td>
              <td className="px-4 py-3 font-medium text-zero-text-2">
                {pick(row.use)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

const ownCss = `// a link of your own: the colour change on zzzUI's hover timing
<a className="text-zero-text-2 transition-colors duration-(--zero-dur-fast) ease-(--zero-ease-out) hover:text-zero-text">
  Route history
</a>

// a popup of your own, opened by Base UI: the same reveal and dismiss as zzzUI's
<Popover.Popup className="panel pop">…</Popover.Popup>`;

const ownPlainCss = `.route-line {
  transition: stroke-dashoffset var(--zero-dur-slow) var(--zero-ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .route-line {
    transition: none;
  }
}`;

const ownJs = `import { motion, useReducedMotion } from "motion/react";
import { transition } from "@/lib/zero/motion";

function JobRow({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.li
      initial={{ opacity: 0, x: reduce ? 0 : "1.5em" }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, transition: transition.dismiss }}
      transition={transition.reveal}
    >
      {children}
    </motion.li>
  );
}`;

const faster = `/* everything twice as quick */
:root {
  --zero-dur-instant: 35ms;
  --zero-dur-fast: 70ms;
  --zero-dur-base: 120ms;
  --zero-dur-slow: 210ms;
}

/* the loops, the glitch and the hold only where motion is welcome,
   so that reduced motion still sets them to zero */
@media (prefers-reduced-motion: no-preference) {
  :root {
    --zero-dur-loop: 800ms;
    --zero-dur-glitch: 160ms;
    --zero-dur-hold: 240ms;
  }
}`;

export default async function MotionGuide({ params }: LangProps) {
  await enter(params);
  return (
    <>
      <JsonLd data={guideGraph("/docs/guides/motion", "2026-11-04")} />
      <DocHeader
        title={pick({ en: "Motion in zzzUI", zh: "zzzUI 的动效" })}
        lead={pick({
          en: "Every move in zzzUI is timed from one small set of durations and easings, the same numbers in CSS and in JavaScript. Here are those timings, what each named move is for, what reduced motion does to it, and how to time your own animations to match.",
          zh: "zzzUI 的所有动效都取自同一组为数不多的时长与缓动，CSS 和 JavaScript 中的数值完全一致。本指南列出这些参数、每种命名动效的用途、开启「减少动态效果」后各自的变化，以及如何让自己的动画沿用同一套参数。",
        })}
      />

      <DocSection
        id="timings"
        title={pick({ en: "Timings and easings", zh: "时长与缓动" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                The animation tokens live in two files that hold the same
                numbers: <code>motion.css</code>, custom properties for
                transitions written in CSS, and <code>@/lib/zero/motion</code>,
                the same values in seconds for the <code>motion</code> library.
                Both come with the foundation. No component picks a timing of
                its own: a move that needs one gets a name here first. Under
                reduced motion some of these drop to zero; the table below says
                which.
              </p>
            ),
            zh: (
              <p>
                动效的设计 token 分别写在两个文件中，数值一一对应：
                <code>motion.css</code> 以自定义属性的形式提供给 CSS 过渡使用；
                <code>@/lib/zero/motion</code> 以秒为单位提供同样的数值，供{" "}
                <code>motion</code>{" "}
                库使用。两者都随地基一并安装。组件不会自行设定时长或缓动：某个动效需要新的取值时，先在这里为它命名。开启「减少动态效果」后，其中一部分会降为零，具体见下文。
              </p>
            ),
          })}
        </Prose>
        <TimingTable
          label={pick({ en: "Durations", zh: "时长" })}
          rows={durations}
        />
        <TimingTable
          label={pick({ en: "Easings", zh: "缓动" })}
          rows={easings}
        />
        <Prose>
          {pick({
            en: (
              <p>
                <code>motion.ts</code> also names whole transitions, so a
                component asks for a move rather than a number:{" "}
                <code>press</code> (instant, out), <code>release</code> (base,
                spring), <code>slide</code> (a stiff spring: stiffness 640,
                damping 44, mass 0.9), <code>reveal</code> (base, out),{" "}
                <code>dismiss</code> (fast, in), <code>roll</code> (slow, out)
                and <code>float</code> (twice slow, out). Their signatures are
                on <Link href={link("/docs/hooks")}>Hooks and helpers</Link>.
              </p>
            ),
            zh: (
              <p>
                <code>motion.ts</code>{" "}
                还为整段过渡命名，组件按名称取用，而不是直接写数值：
                <code>press</code>（instant，out）、<code>release</code>
                （base，spring）、<code>slide</code>
                （偏硬的弹簧：stiffness 640、damping 44、mass 0.9）、
                <code>reveal</code>（base，out）、<code>dismiss</code>
                （fast，in）、<code>roll</code>（slow，out）和{" "}
                <code>float</code>（slow 的两倍，out）。类型签名见
                <Link href={link("/docs/hooks")}>Hooks 与辅助函数</Link>。
              </p>
            ),
          })}
        </Prose>
      </DocSection>

      <DocSection
        id="moves"
        title={pick({ en: "The named moves", zh: "命名动效" })}
      >
        <Prose>
          {pick({
            en: (
              <ul>
                <li>
                  <strong>Press and release.</strong> A Button, a checkbox, a
                  toggle shrinks to <code>--zero-press-scale</code> in 70 ms
                  while held, then springs back past its rest in 240 ms. The
                  slider's thumb does the same while dragged.
                </li>
                <li>
                  <strong>Slide.</strong> The accent slab under the tabs springs
                  to the tab you pick (<code>transition.slide</code>).
                </li>
                <li>
                  <strong>Reveal and dismiss.</strong> What floats (dialogs,
                  popovers, menus, selects, tooltips) grows out of its trigger
                  with <code>pop</code> and folds back faster; a dialog's
                  backdrop uses <code>fade</code>. Both are driven by Base UI's{" "}
                  <code>data-starting-style</code> and{" "}
                  <code>data-ending-style</code>. Sheets and drawers slide in
                  from their edge; collapsibles and accordions unfold their
                  height.
                </li>
                <li>
                  <strong>Sheen.</strong> A band of light crosses a slab along
                  the slant, once, when it is pointed at (the <code>sheen</code>{" "}
                  utility). It does not play on a screen without hover.
                </li>
                <li>
                  <strong>Live.</strong> With <code>data-zero-live</code> set,
                  the one active thing in a group (the selected tab, a pressed
                  toggle, a switch turned on, a checked box) gets that band
                  every 3.2 seconds. Off by default; see{" "}
                  <Link href={link("/docs/guides/theme-tokens")}>Theming</Link>.
                </li>
                <li>
                  <strong>Glint and the waiting loops.</strong> While something
                  is not there yet: Skeleton drags a faint band across itself (
                  <code>glint</code>), an indeterminate Progress sweeps a block
                  from end to end, Spinner turns, and a gauge running low, the
                  ticker's dot and Dialogue's continue arrow breathe (
                  <code>animate-zero-pulse</code>). All run on{" "}
                  <code>--zero-dur-loop</code>.
                </li>
                <li>
                  <strong>Glitch.</strong> A few hard, stepped jumps of a
                  heading as it arrives, split into a red and a blue ghost, then
                  still. Cut-in's title wears it; the <code>glitch</code>{" "}
                  utility puts it on any heading.
                </li>
                <li>
                  <strong>Cut-in.</strong> A band wiped in from the left on the
                  slant, and out to the right, faster.
                </li>
                <li>
                  <strong>Drift.</strong> The hatching carried sideways at about
                  33 px a second under a screen that waits, such as the
                  showcase's first screen (<code>animate-zero-drift</code>).
                </li>
                <li>
                  <strong>The pattern.</strong> Small shapes flowing down and to
                  the right at about 4 px a second under large dark areas (the{" "}
                  <code>pattern</code> utility).
                </li>
                <li>
                  <strong>Chart drawing.</strong> A chart is drawn when a
                  quarter of it comes into view; spread <code>chartMotion</code>{" "}
                  on each series and its marks grow in 720 ms.
                </li>
                <li>
                  <strong>Roll and float.</strong> Counter rolls its number to
                  the new value; with <code>delta</code> the change floats up
                  off it and fades. Floating text rises and fades on the same
                  float timing.
                </li>
              </ul>
            ),
            zh: (
              <ul>
                <li>
                  <strong>按下与回弹。</strong>
                  Button、复选框、Toggle 被按住时在 70 ms 内缩小到{" "}
                  <code>--zero-press-scale</code>，松开后在 240 ms
                  内回弹，越过静止位置再落定。Slider 的滑块在拖动时也是如此。
                </li>
                <li>
                  <strong>滑动。</strong>
                  标签页下方的强调色斜切块以弹簧动画移到选中的标签页（
                  <code>transition.slide</code>）。
                </li>
                <li>
                  <strong>展开与收起。</strong>
                  弹出层（对话框、Popover、菜单、Select、Tooltip）用{" "}
                  <code>pop</code>{" "}
                  从触发器处展开，收起时更快；对话框背后的遮罩用{" "}
                  <code>fade</code>。两者都由 Base UI 的{" "}
                  <code>data-starting-style</code> 和{" "}
                  <code>data-ending-style</code> 驱动。Sheet 和 Drawer
                  从所在的边缘滑入，Collapsible 和 Accordion 则沿高度方向展开。
                </li>
                <li>
                  <strong>高光。</strong>
                  指针指向斜切块时，一道高光沿斜切方向扫过一次（
                  <code>sheen</code> 工具类）。不支持悬停的设备上不播放。
                </li>
                <li>
                  <strong>激活项高光。</strong>设置 <code>data-zero-live</code>{" "}
                  后，每组中的激活项（选中的标签页、按下的 Toggle、开启的
                  Switch、勾选的复选框）每隔 3.2
                  秒扫过一次同样的高光。默认关闭，详见
                  <Link href={link("/docs/guides/theme-tokens")}>主题</Link>。
                </li>
                <li>
                  <strong>淡光与等待类循环动画。</strong>
                  内容尚未就绪时：Skeleton 上有一道淡光扫过（
                  <code>glint</code>），不确定进度的 Progress
                  有一个滑块来回移动，Spinner 旋转；数值偏低的数值条、Ticker
                  的圆点和 Dialogue 的继续箭头呼吸闪烁（
                  <code>animate-zero-pulse</code>）。它们都以{" "}
                  <code>--zero-dur-loop</code> 为周期。
                </li>
                <li>
                  <strong>故障效果。</strong>
                  标题出现时做几次生硬的阶跃式跳动，错开成一红一蓝两道重影，随后静止。Cut-in
                  的标题带有这一效果；<code>glitch</code>{" "}
                  工具类可以把它加到任意标题上。
                </li>
                <li>
                  <strong>Cut-in 横幅。</strong>
                  横幅沿斜切方向从左侧划入，再更快地向右划出。
                </li>
                <li>
                  <strong>斜线纹理横移。</strong>
                  在等待中的界面（例如展示页的首屏）下方，斜线纹理以每秒约 33 px
                  的速度横向移动（<code>animate-zero-drift</code>）。
                </li>
                <li>
                  <strong>流动图案。</strong>
                  在大块深色区域的底层，小图形以每秒约 4 px 的速度向右下方流动（
                  <code>pattern</code> 工具类）。
                </li>
                <li>
                  <strong>图表绘制。</strong>
                  图表有四分之一进入视口时才开始绘制；在每个数据系列上展开{" "}
                  <code>chartMotion</code>，图形会在 720 ms 内增长到各自的数值。
                </li>
                <li>
                  <strong>数字滚动与变化量上浮。</strong>Counter
                  的数字滚动到新值；设置 <code>delta</code>{" "}
                  后，变化量从数字旁上浮并淡出。Floating text 的浮字也按同样的
                  float 时长上浮、淡出。
                </li>
              </ul>
            ),
          })}
        </Prose>
        <Demo
          file="motion-moves"
          title={pick({
            en: "Slide, roll and float, press and release",
            zh: "滑动、数字滚动与上浮、按下与回弹",
          })}
        >
          <MotionMoves />
        </Demo>
      </DocSection>

      <DocSection
        id="reduced"
        title={pick({ en: "Reduced motion", zh: "减少动态效果" })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  With the system's reduced motion setting on, motion.css sets
                  the loop, glitch, cut and hold durations and the sheen to
                  zero, the press scale and the pop's stretch to 1, turns live
                  off and pauses the pattern. The components that move by
                  JavaScript ask <code>motion</code>'s{" "}
                  <code>useReducedMotion</code> or the media query themselves.
                  Colour changes and fades stay, as they carry state without
                  travelling. Move by move:
                </p>
                <ul>
                  <li>
                    <strong>Press:</strong> no shrink; the fill still changes
                    colour.
                  </li>
                  <li>
                    <strong>Slide:</strong> the tab slab jumps to its place.
                  </li>
                  <li>
                    <strong>Reveal and dismiss:</strong> popups fade without
                    growing; sheets, drawers and navigation menus fade without
                    sliding; collapsibles and accordions open at once.
                  </li>
                  <li>
                    <strong>Sheen and live:</strong> neither plays.
                  </li>
                  <li>
                    <strong>Waiting loops:</strong> they stand still. The
                    glint's band stays out of sight, Spinner holds still, the
                    pulse stops, and an indeterminate Progress shows a full,
                    faint bar.
                  </li>
                  <li>
                    <strong>Glitch and cut-in:</strong> no glitch; the band
                    appears and goes without the wipe.
                  </li>
                  <li>
                    <strong>Gauge:</strong> the trail does not wait.
                  </li>
                  <li>
                    <strong>Pattern:</strong> it stays, paused.
                  </li>
                  <li>
                    <strong>Drift:</strong> the utility does not stop itself;
                    add <code>motion-reduce:animate-none</code> beside{" "}
                    <code>animate-zero-drift</code>, as the showcase does.
                  </li>
                  <li>
                    <strong>Charts:</strong> drawn at once when they mount;
                    Recharts skips the growing.
                  </li>
                  <li>
                    <strong>Counter, floating text, feed:</strong> the number
                    changes without rolling; changes, numbers and rows fade
                    where they are, without rising or sliding.
                  </li>
                  <li>
                    <strong>Ticker:</strong> the band stops and can be scrolled;
                    Dialogue shows a whole line at once.
                  </li>
                </ul>
              </>
            ),
            zh: (
              <>
                <p>
                  系统开启「减少动态效果」后，motion.css
                  会把循环、故障效果、划入划出和残影停留的时长以及高光降为零，把按下时的缩放比例和弹出层的展开幅度设为
                  1，关闭激活项高光，并暂停流动图案。由 JavaScript
                  驱动的组件则自行通过 <code>motion</code> 的{" "}
                  <code>useReducedMotion</code>{" "}
                  或媒体查询判断。颜色变化和淡入淡出照常保留：它们传达状态，又不涉及位移。各动效的变化如下：
                </p>
                <ul>
                  <li>
                    <strong>按下：</strong>不再缩小，填充色仍会变化。
                  </li>
                  <li>
                    <strong>滑动：</strong>标签页的斜切块直接跳到目标位置。
                  </li>
                  <li>
                    <strong>展开与收起：</strong>
                    弹出层只淡入淡出，不再展开；Sheet、Drawer 和 Navigation menu
                    只淡入淡出，不再滑动；Collapsible 和 Accordion 直接展开。
                  </li>
                  <li>
                    <strong>高光与激活项高光：</strong>都不播放。
                  </li>
                  <li>
                    <strong>等待类循环动画：</strong>
                    全部静止。淡光不再出现，Spinner
                    停止旋转，呼吸闪烁停止，不确定进度的 Progress
                    显示为一整条半透明的进度条。
                  </li>
                  <li>
                    <strong>故障效果与 Cut-in 横幅：</strong>
                    故障效果不播放；横幅不经过划入划出，直接出现、直接消失。
                  </li>
                  <li>
                    <strong>数值条：</strong>残影不再停留。
                  </li>
                  <li>
                    <strong>流动图案：</strong>保留，但暂停流动。
                  </li>
                  <li>
                    <strong>斜线纹理横移：</strong>
                    这个工具类不会自行停止；需要在{" "}
                    <code>animate-zero-drift</code> 旁加上{" "}
                    <code>motion-reduce:animate-none</code>
                    ，展示页就是这样做的。
                  </li>
                  <li>
                    <strong>图表：</strong>挂载后立即完整绘制，Recharts
                    跳过增长动画。
                  </li>
                  <li>
                    <strong>Counter、Floating text、Feed：</strong>
                    数字直接变为新值，不再滚动；变化量、浮字和条目在原位淡入淡出，不再上浮或滑入。
                  </li>
                  <li>
                    <strong>Ticker：</strong>
                    横带停止滚动，改为可手动滚动；Dialogue 直接显示整行文字。
                  </li>
                </ul>
              </>
            ),
          })}
        </Prose>
      </DocSection>

      <DocSection
        id="yours"
        title={pick({ en: "Time your own", zh: "为自己的动画设定时长" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                In CSS and Tailwind, read the custom properties:{" "}
                <code>duration-(--zero-dur-fast)</code>,{" "}
                <code>ease-(--zero-ease-out)</code>. A popup of your own on Base
                UI takes the <code>pop</code> or <code>fade</code> utility as it
                is. Only the tokens listed above drop to zero under reduced
                motion, so anything of yours that travels needs its own{" "}
                <code>motion-reduce:</code> variant or media query.
              </p>
            ),
            zh: (
              <p>
                在 CSS 和 Tailwind 中直接读取这些自定义属性：
                <code>duration-(--zero-dur-fast)</code>、
                <code>ease-(--zero-ease-out)</code>。基于 Base UI
                的自定义弹出层可以直接使用 <code>pop</code> 或 <code>fade</code>{" "}
                工具类。开启「减少动态效果」时，只有上文列出的设计 token
                会降为零，因此自己写的带位移的动画需要另加{" "}
                <code>motion-reduce:</code> 变体或媒体查询。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={ownCss} />
        <CodeBlock code={ownPlainCss} lang="css" />
        <Prose>
          {pick({
            en: (
              <p>
                With the <code>motion</code> library, import the named
                transitions. They are plain numbers, not the custom properties,
                so reduced motion is up to you: ask{" "}
                <code>useReducedMotion</code> and leave out the travel, as Feed
                does for its rows.
              </p>
            ),
            zh: (
              <p>
                使用 <code>motion</code>{" "}
                库时，导入命名过渡即可。它们是普通的数值，并不读取 CSS
                自定义属性，因此「减少动态效果」需要自己处理：像 Feed
                处理条目那样，用 <code>useReducedMotion</code>{" "}
                判断，并去掉位移。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={ownJs} />
      </DocSection>

      <DocSection
        id="speed"
        title={pick({
          en: "Speed the whole set up or down",
          zh: "整体调快或调慢",
        })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  On install, the foundation's CSS is merged into your
                  stylesheet; redefine the durations after it to change the feel
                  of every component at once. Put the loop, glitch and hold
                  durations inside{" "}
                  <code>@media (prefers-reduced-motion: no-preference)</code>:
                  set on a plain <code>:root</code> after the foundation, they
                  would override the zeroes that reduced motion relies on.
                </p>
                <p>
                  The JavaScript side does not read these properties. To scale
                  the tab slide, the counter's roll, the feed and the chart's
                  drawing too, change the numbers in{" "}
                  <code>lib/zero/motion.ts</code>, which the registry writes
                  into your project. In zzzUI's own repository, the studio (
                  <code>/studio</code>, development only) has a Speed dial that
                  scales the CSS durations live and gives you the CSS to copy;
                  at 2× everything plays in half the time.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  安装时，地基的 CSS
                  会合并进你的样式表；在它之后重新定义这些时长，即可一次性改变所有组件的手感。循环、故障效果和残影停留这三项时长要写在{" "}
                  <code>@media (prefers-reduced-motion: no-preference)</code>{" "}
                  中：如果写在地基之后的普通 <code>:root</code>{" "}
                  里，就会覆盖「减少动态效果」所依赖的零值。
                </p>
                <p>
                  JavaScript 一侧不读取这些自定义属性。若要让标签页滑动、Counter
                  的数字滚动、Feed 和图表绘制也随之变化，需要修改{" "}
                  <code>lib/zero/motion.ts</code> 中的数值，这个文件由 registry
                  写入你的项目。在 zzzUI 自己的仓库中，studio（
                  <code>/studio</code>，仅在开发环境可用）提供一个 Speed
                  旋钮，可以实时缩放 CSS 时长，并给出可复制的 CSS；设为 2×
                  时，所有动效的用时都缩短为原来的一半。
                </p>
              </>
            ),
          })}
        </Prose>
        <CodeBlock code={faster} lang="css" title="globals.css" />
      </DocSection>
    </>
  );
}
