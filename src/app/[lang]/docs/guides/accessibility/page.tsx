import Link from "next/link";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { guideGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { CodeBlock } from "../../_components/code-block";
import { DocHeader, DocSection, Prose } from "../../_components/doc";

export const generateMetadata = metadataFor("/docs/guides/accessibility");

const label = `<Button variant="ghost" aria-label="Close the briefing">
  <CloseIcon />
</Button>

<Field>
  <FieldLabel>Courier name</FieldLabel>
  <Input />
</Field>`;

const words = `<Dialog>
  <DialogContent closeLabel="关闭">…</DialogContent>
</Dialog>
<Stat
  label="速度"
  value={4}
  compare={3}
  labels={{
    same: "与当前相同",
    diff: (amount, more, better) =>
      \`比当前\${more ? "高" : "低"} \${amount}，\${better ? "更好" : "更差"}\`,
  }}
/>`;

export default async function AccessibilityGuide({ params }: LangProps) {
  await enter(params);
  return (
    <>
      <JsonLd data={guideGraph("/docs/guides/accessibility", "2026-11-04")} />
      <DocHeader
        title={pick({
          en: "Accessibility in zzzUI",
          zh: "zzzUI 的无障碍设计",
        })}
        lead={pick({
          en: "A loud game-UI look and a page anyone can use are not at odds. Here is what zzzUI's components take care of, what is left to you, and how every page of these docs is checked.",
          zh: "张扬的游戏 UI 风格，与人人都能使用的页面并不冲突。本指南说明 zzzUI 的组件为你处理了哪些事、哪些需要你自己完成，以及这套文档的每一页是如何检查的。",
        })}
      />

      <DocSection
        id="given"
        title={pick({ en: "What the components do", zh: "组件负责的部分" })}
      >
        <Prose>
          {pick({
            en: (
              <ul>
                <li>
                  <strong>Semantics and focus.</strong> The interactive
                  components are built on Base UI, which follows the WAI-ARIA
                  patterns: the right roles and states, focus moved into a
                  dialog and back to its trigger when it closes, arrow keys
                  within a group. Each component page lists its keys under{" "}
                  <em>Keyboard and accessibility</em>.
                </li>
                <li>
                  <strong>The selection frame.</strong> Focus from the keyboard
                  turns the outline yellow and opens an ink gap inside it, so
                  the frame reads on any fill, the lime accent included. It
                  shows for the keyboard only, not under a click.
                </li>
                <li>
                  <strong>Contrast.</strong> Text on the ground is 16.7 : 1, the
                  secondary grey 7.5 : 1 and the quietest 5.4 : 1, all above
                  WCAG AA for small text. Ink on every accent preset is 7 : 1 or
                  more, and a colour of your own below that is refused.
                </li>
                <li>
                  <strong>Reduced motion.</strong> With the system setting on,
                  the decorative motion stops (the sheen, the live sheen, the
                  glitch, the waiting loops, the flowing pattern, the drifting
                  hatching) and the rest lands without travelling: tabs, popups,
                  charts, counters.
                </li>
                <li>
                  <strong>Words for screen readers.</strong> What a component
                  says by itself (a stat's change, a close button, the compass's
                  points) has an English default and can be replaced through its{" "}
                  <code>labels</code> or <code>label</code> props.
                </li>
              </ul>
            ),
            zh: (
              <ul>
                <li>
                  <strong>语义与焦点。</strong>可交互的组件都基于 Base UI
                  构建，它遵循 WAI-ARIA
                  的设计模式：提供正确的角色与状态，打开对话框时把焦点移入、关闭后交还给触发器，在一组控件内用方向键移动。每个组件页的「键盘与无障碍」一节列出了它支持的按键。
                </li>
                <li>
                  <strong>焦点框。</strong>
                  通过键盘获得焦点时，描边变为黄色，内侧留出一道墨黑间隙，因此焦点框在任何填充色上都清晰可见，包括
                  lime 强调色。焦点框只在键盘操作时出现，鼠标点击时不显示。
                </li>
                <li>
                  <strong>对比度。</strong>正文文字在底色上的对比度为 16.7 :
                  1，次要灰色为 7.5 : 1，最暗的灰色为 5.4 : 1，均达到 WCAG
                  对小号文字的 AA
                  标准。墨黑文字在每个强调色预设上的对比度都不低于 7 :
                  1，低于这一数值的自定义颜色会被拒绝。
                </li>
                <li>
                  <strong>减少动态效果。</strong>
                  开启系统的「减少动态效果」后，装饰性动效全部停止（高光、激活项高光、故障效果、等待中的循环动画、流动图案、横移的斜线纹理），其余动效直接到位、不经过移动：标签页、弹出层、图表、计数器。
                </li>
                <li>
                  <strong>读屏文案。</strong>
                  组件自带的文字（数值的涨跌、关闭按钮、罗盘的方位等）都有英文默认值，可以通过{" "}
                  <code>labels</code> 或 <code>label</code> 属性替换。
                </li>
              </ul>
            ),
          })}
        </Prose>
      </DocSection>

      <DocSection
        id="yours"
        title={pick({ en: "What is left to you", zh: "需要你完成的部分" })}
      >
        <Prose>
          {pick({
            en: (
              <ul>
                <li>
                  Give an icon-only button a name (<code>aria-label</code>), and
                  every input a label:{" "}
                  <Link href={link("/docs/field")}>Field</Link> ties a label, a
                  description and an error to its control.
                </li>
                <li>
                  Keep headings that carry content level: <code>tilt</code> is
                  for short display lettering, and a long title that leans is
                  hard to read.
                </li>
                <li>
                  Put the flowing <code>pattern</code> only under large dark
                  areas, never under text meant to be read at length, and keep{" "}
                  <code>data-zero-live</code> off where many controls sit
                  together.
                </li>
                <li>
                  If you write your own accent or colours, keep ink text on them
                  at 7 : 1 (<code>accentContrast</code> measures it), and keep
                  red for danger. The focus frame's ink gap keeps it visible on
                  any accent, a yellow one included.
                </li>
                <li>
                  In another language, pass the components' words in it, and set{" "}
                  <code>lang</code> (and <code>dir</code> for a right-to-left
                  one) on <code>&lt;html&gt;</code>.
                </li>
              </ul>
            ),
            zh: (
              <ul>
                <li>
                  为纯图标按钮提供名称（<code>aria-label</code>
                  ），为每个输入框配上标签：
                  <Link href={link("/docs/field")}>Field</Link>{" "}
                  会把标签、说明和错误信息关联到对应的控件。
                </li>
                <li>
                  承载内容的标题保持水平：<code>tilt</code>{" "}
                  只用于简短的展示性文字，倾斜的长标题难以阅读。
                </li>
                <li>
                  流动的 <code>pattern</code>{" "}
                  只铺在大块深色区域，不要置于需要长时间阅读的文字下方；控件密集的区域不要开启{" "}
                  <code>data-zero-live</code>。
                </li>
                <li>
                  自定义强调色或其他颜色时，墨黑文字在其上的对比度应保持在 7 : 1
                  以上（可用 <code>accentContrast</code>{" "}
                  测量），并把红色留给危险状态。焦点框内侧留有墨黑间隙，因此在任何强调色上都清晰可见，黄色的强调色也不例外。
                </li>
                <li>
                  使用其他语言时，用该语言传入组件文案，并在{" "}
                  <code>&lt;html&gt;</code> 上设置 <code>lang</code>
                  （从右到左的语言还要设置 <code>dir</code>）。
                </li>
              </ul>
            ),
          })}
        </Prose>
        <CodeBlock code={label} />
        <CodeBlock code={words} />
      </DocSection>

      <DocSection
        id="checked"
        title={pick({ en: "How it is checked", zh: "如何检查" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                Before every release, each page of this site, in both languages,
                is run through axe at a desktop width and at a phone's (375 px),
                and tabbed through key by key: every stop must show the focus
                frame, and no page may scroll sideways on a phone. The demos are
                photographed and compared pixel by pixel too, so a change that
                moves a focus frame or a contrast shows up. Do the same for your
                screens: a keyboard pass and a screen reader (VoiceOver, NVDA)
                find what tools miss.
              </p>
            ),
            zh: (
              <p>
                每次发版前，本站中英文的每一页都会在桌面宽度和手机宽度（375
                px）下用 axe 检查，并用 Tab
                键逐个走一遍：每个焦点停留处都必须显示焦点框，手机上任何页面都不得横向滚动。所有示例也会截图并逐像素比对，因此任何影响焦点框或对比度的改动都会被发现。你的界面也可以照此检查：用键盘完整操作一遍，再用读屏软件（VoiceOver、NVDA）听一遍，能发现工具查不出的问题。
              </p>
            ),
          })}
        </Prose>
      </DocSection>
    </>
  );
}
