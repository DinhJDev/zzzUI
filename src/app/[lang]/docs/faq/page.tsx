import Link from "next/link";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { REPO_URL } from "@/lib/site";
import { docGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { CodeBlock } from "../_components/code-block";
import { DocHeader, DocSection, ExternalLink, Prose } from "../_components/doc";

export const generateMetadata = metadataFor("/docs/faq");

const italicNext = `const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  style: ["normal", "italic"],
});`;

const italicCss = `@import "@fontsource-variable/montserrat";
@import "@fontsource-variable/montserrat/wght-italic.css";`;

const update = `# what would change, file by file
pnpm dlx shadcn@latest add @zzzui/button --diff

# replace your copy with the registry's
pnpm dlx shadcn@latest add @zzzui/button --overwrite`;

export default async function FaqPage({ params }: LangProps) {
  await enter(params);
  return (
    <>
      <JsonLd data={docGraph("/docs/faq")} />
      <DocHeader
        title={pick({
          en: "FAQ and troubleshooting",
          zh: "常见问题与排错",
        })}
        lead={pick({
          en: "What people run into when they first install zzzUI, and what to do about it.",
          zh: "初次安装 zzzUI 时常遇到的问题，以及对应的处理办法。",
        })}
      />

      <DocSection
        id="italic"
        title={pick({
          en: "The labels lean, but the letters look stretched",
          zh: "标签是斜的，但字形像被拉歪了",
        })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                That is the browser slanting the upright face because the true
                italic is not loaded. In Next, ask for it where your layout
                loads Montserrat:
              </p>
            ),
            zh: (
              <p>
                这是因为没有加载真正的斜体，浏览器只能把正体直接倾斜显示。在
                Next 中，在布局里加载 Montserrat 的地方一并加载斜体：
              </p>
            ),
          })}
        </Prose>
        <CodeBlock title="app/layout.tsx" code={italicNext} />
        <Prose>
          {pick({
            en: (
              <p>
                Outside Next the face comes from Fontsource; import its italic
                next to it in your stylesheet (see{" "}
                <Link href={link("/docs/frameworks")}>Other frameworks</Link>):
              </p>
            ),
            zh: (
              <p>
                不使用 Next 时，字体由 Fontsource 提供；在样式表中 Montserrat
                的引入语句之后，再引入它的斜体（见
                <Link href={link("/docs/frameworks")}>其他框架</Link>）：
              </p>
            ),
          })}
        </Prose>
        <CodeBlock lang="css" title="index.css" code={italicCss} />
      </DocSection>

      <DocSection
        id="light"
        title={pick({
          en: "The components look wrong on my page",
          zh: "组件在页面上显示异常",
        })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                zzzUI is dark only and has no light theme to switch to. Put its
                components on a dark ground (<code>bg-zero-ground</code>), or
                add <code>@zzzui/theme</code>: it points shadcn's variables at
                zzzUI's colours in light mode and dark alike, so the rest of the
                page matches.
              </p>
            ),
            zh: (
              <p>
                zzzUI 只有暗色，没有可以切换的亮色主题。请把组件置于深色底色上（
                <code>bg-zero-ground</code>），或者安装{" "}
                <code>@zzzui/theme</code>：它会把 shadcn 的变量指向 zzzUI
                的配色，亮色与暗色模式下都是如此，页面其余部分因而与之一致。
              </p>
            ),
          })}
        </Prose>
      </DocSection>

      <DocSection
        id="shadcn"
        title={pick({
          en: "Can it live next to shadcn/ui's own components?",
          zh: "能和 shadcn/ui 自带的组件共存吗？",
        })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                Yes. zzzUI's files land in <code>components/zero/</code> and{" "}
                <code>lib/zero/</code> and import only each other, never{" "}
                <code>components/ui/</code> or <code>lib/utils</code>. They are
                built on Base UI; shadcn/ui's components may be built on Radix.
                Both can be in one project, and only the components you use are
                bundled.
              </p>
            ),
            zh: (
              <p>
                可以。zzzUI 的文件写入 <code>components/zero/</code> 与{" "}
                <code>lib/zero/</code>，只相互引用，从不引用{" "}
                <code>components/ui/</code> 或 <code>lib/utils</code>。zzzUI
                基于 Base UI，而 shadcn/ui 的组件可能基于
                Radix；两者可以共存于同一个项目，打包时只包含实际用到的组件。
              </p>
            ),
          })}
        </Prose>
      </DocSection>

      <DocSection
        id="versions"
        title={pick({
          en: "Which versions does it need?",
          zh: "需要哪些版本？",
        })}
      >
        <Prose>
          {pick({
            en: (
              <ul>
                <li>
                  <strong>React 19.</strong> Components take <code>ref</code> as
                  a prop, without <code>forwardRef</code>.
                </li>
                <li>
                  <strong>Tailwind CSS v4.</strong> The foundation is written in{" "}
                  <code>@theme</code> and <code>@utility</code>, which v3 does
                  not read.
                </li>
                <li>
                  <strong>Base UI</strong> is installed with the components; you
                  do not add it yourself.
                </li>
              </ul>
            ),
            zh: (
              <ul>
                <li>
                  <strong>React 19。</strong>组件直接以属性接收 <code>ref</code>
                  ，无需 <code>forwardRef</code>。
                </li>
                <li>
                  <strong>Tailwind CSS v4。</strong>地基用 <code>@theme</code>{" "}
                  和 <code>@utility</code> 写成，v3 无法识别。
                </li>
                <li>
                  <strong>Base UI</strong> 随组件一起安装，无需另行添加。
                </li>
              </ul>
            ),
          })}
        </Prose>
      </DocSection>

      <DocSection
        id="server"
        title={pick({
          en: "Can I use them in Server Components?",
          zh: "能在服务端组件中使用吗？",
        })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                Yes, import any of them from a Server Component. The ones that
                need the browser (anything with state, a popup or a keyboard)
                start with <code>"use client"</code> and become the client
                boundary themselves; the rest, such as Card, Badge or Alert,
                render on the server.
              </p>
            ),
            zh: (
              <p>
                可以，任何组件都能在服务端组件中直接引入。依赖浏览器的组件（带状态、弹出层或键盘交互的）以{" "}
                <code>"use client"</code>{" "}
                开头，本身即构成客户端边界；其余组件（如
                Card、Badge、Alert）在服务端渲染。
              </p>
            ),
          })}
        </Prose>
      </DocSection>

      <DocSection
        id="corners"
        title={pick({
          en: "How do I round the corners, or change the slant?",
          zh: "怎样改成圆角，或者调整斜切角度？",
        })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                Once, on <code>&lt;html&gt;</code>:{" "}
                <code>data-zero-radius="md"</code> (none, sm, md, lg or full)
                rounds every component, and the slant goes to 0° with it.
                Without a radius, <code>--zero-slant</code> sets the angle. Both
                are in{" "}
                <Link href={link("/docs/guides/theme-tokens#corners")}>
                  Theming
                </Link>
                ; never round one component by hand.
              </p>
            ),
            zh: (
              <p>
                在 <code>&lt;html&gt;</code> 上设置一次即可：
                <code>data-zero-radius="md"</code>（可选
                none、sm、md、lg、full）让所有组件变成圆角，斜切角度同时变为
                0°。不设圆角时，用 <code>--zero-slant</code> 调整角度。详见
                <Link href={link("/docs/guides/theme-tokens#corners")}>
                  主题
                </Link>
                ；不要单独给某个组件手动加圆角。
              </p>
            ),
          })}
        </Prose>
      </DocSection>

      <DocSection
        id="motion"
        title={pick({
          en: "How do I calm the motion down?",
          zh: "怎样减弱动效？",
        })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                When the system asks for reduced motion, zzzUI stops what
                travels by itself: the tab slab jumps instead of sliding, the
                waiting loops stand still, the background pattern pauses; colour
                changes and fades stay. The light crossing active controls is
                off unless you set <code>data-zero-live</code>. To slow down or
                speed up every component at once, see{" "}
                <Link href={link("/docs/guides/motion#speed")}>Motion</Link>.
              </p>
            ),
            zh: (
              <p>
                系统开启「减少动态效果」时，zzzUI
                会自动停止会移动的动画：标签页滑块直接跳到位，等待中的循环动画静止，背景图案暂停；颜色变化与淡入淡出保留。激活项高光默认关闭，设置{" "}
                <code>data-zero-live</code>{" "}
                才会出现。如需统一调快或调慢所有组件的动效，见
                <Link href={link("/docs/guides/motion#speed")}>动效</Link>指南。
              </p>
            ),
          })}
        </Prose>
      </DocSection>

      <DocSection
        id="update"
        title={pick({
          en: "How do I update a component I installed?",
          zh: "已经装好的组件怎样更新？",
        })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                The code is yours once it lands, so nothing updates it behind
                your back. Look at what changed first, then replace your copy;
                anything you edited in it is replaced too, so carry your changes
                over by hand. What changed in each version is in the{" "}
                <Link href={link("/docs/changelog")}>changelog</Link>.
              </p>
            ),
            zh: (
              <p>
                代码安装到项目后即归你所有，不会被自动更新。先查看改动，再替换本地文件；你改过的地方也会被覆盖，需要手动迁移回去。每个版本改了什么，见
                <Link href={link("/docs/changelog")}>更新日志</Link>。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock lang="bash" title="terminal" code={update} />
      </DocSection>

      <DocSection
        id="language"
        title={pick({
          en: "Some text is still in English",
          zh: "有些文字还是英文",
        })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                Components that say something on their own, such as a screen
                reader sentence or a close button's name, take it from a{" "}
                <code>labels</code> or <code>label</code> prop. Every one of
                them is listed in{" "}
                <Link href={link("/docs/guides/localization#props")}>
                  Localization
                </Link>
                , along with fonts for Chinese and Japanese.
              </p>
            ),
            zh: (
              <p>
                组件自带的文字，例如供读屏软件朗读的语句、关闭按钮的名称，都来自{" "}
                <code>labels</code> 或 <code>label</code> 属性。完整清单见
                <Link href={link("/docs/guides/localization#props")}>
                  多语言
                </Link>
                指南，中文与日文字体的设置也在那里。
              </p>
            ),
          })}
        </Prose>
      </DocSection>

      <DocSection
        id="license"
        title={pick({ en: "What is the licence?", zh: "使用什么许可证？" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                MIT: use the code, change it, ship it, and keep the licence
                notice with it.{" "}
                <ExternalLink href={`${REPO_URL}/blob/main/LICENSE`}>
                  LICENSE
                </ExternalLink>
              </p>
            ),
            zh: (
              <p>
                MIT：可以使用、修改、分发代码，只需保留许可声明。
                <ExternalLink href={`${REPO_URL}/blob/main/LICENSE`}>
                  LICENSE
                </ExternalLink>
              </p>
            ),
          })}
        </Prose>
      </DocSection>
    </>
  );
}
