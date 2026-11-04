import Link from "next/link";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { REGISTRY_URL } from "@/lib/site";
import { docGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { CodeBlock } from "../_components/code-block";
import { DocHeader, DocSection, Prose } from "../_components/doc";

export const generateMetadata = metadataFor("/docs/frameworks");

const create = `# pick the template: vite, start, react-router or astro
pnpm dlx shadcn@latest init -t vite -b base`;

const add = `pnpm dlx shadcn@latest registry add @zzzui=${REGISTRY_URL}
pnpm dlx shadcn@latest add @zzzui/button @zzzui/tabs @zzzui/select`;

const fonts = `@import "@fontsource-variable/montserrat";
@import "@fontsource-variable/montserrat/wght-italic.css";
@import "@fontsource-variable/outfit";`;

const astro = `---
import Layout from "@/layouts/main.astro";
import { Settings } from "@/components/settings";
---

<Layout>
  <Settings client:load />
</Layout>`;

/** Where each template writes <html>, for the dark class. */
const roots = [
  { name: "Vite", file: "src/main.tsx" },
  { name: "TanStack Start", file: "src/routes/__root.tsx" },
  { name: "React Router", file: "app/root.tsx" },
  { name: "Astro", file: "src/layouts/main.astro" },
];

export default async function FrameworksPage({ params }: LangProps) {
  await enter(params);
  return (
    <>
      <JsonLd data={docGraph("/docs/frameworks")} />
      <DocHeader
        title={pick({ en: "Other frameworks", zh: "其他框架" })}
        lead={pick({
          en: "zzzUI installs anywhere shadcn does. Vite, TanStack Start, React Router and Astro each pass a production build with it; what differs from Next is mostly how the fonts arrive, and in Astro, the islands.",
          zh: "凡是能安装 shadcn 的项目，都能安装 zzzUI。Vite、TanStack Start、React Router 与 Astro 均已在接入 zzzUI 后通过生产构建；与 Next 的区别主要在于字体的加载方式，以及 Astro 的岛屿。",
        })}
      />

      <DocSection
        id="create"
        title={pick({ en: "1. Create the project", zh: "1. 创建项目" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                shadcn creates each of them from its own template;{" "}
                <code>-b base</code> picks Base UI, the library zzzUI is built
                on. A project you already have works too, as long as it has a{" "}
                <code>components.json</code>, Tailwind CSS v4 and React 19.
              </p>
            ),
            zh: (
              <p>
                shadcn 为每个框架都备有模板；<code>-b base</code> 选择 Base
                UI，也就是 zzzUI 所基于的组件库。已有的项目同样可以，只要具备{" "}
                <code>components.json</code>、Tailwind CSS v4 与 React 19。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock lang="bash" title="terminal" code={create} />
      </DocSection>

      <DocSection
        id="add"
        title={pick({ en: "2. Add zzzUI", zh: "2. 添加 zzzUI" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                The same two commands as in Next. shadcn rewrites zzzUI's
                imports to your aliases, so React Router's <code>~/</code> needs
                nothing from you.
              </p>
            ),
            zh: (
              <p>
                与 Next 相同的两条命令。shadcn 会把 zzzUI
                的导入路径改写成项目自己的别名，因此 React Router 的{" "}
                <code>~/</code> 别名也无需手动处理。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock lang="bash" title="terminal" code={add} />
      </DocSection>

      <DocSection
        id="fonts"
        title={pick({ en: "3. The fonts", zh: "3. 字体" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                Outside Next, shadcn installs Montserrat and Outfit from
                Fontsource and imports them at the top of your stylesheet. It
                brings Montserrat upright only; add its italic below it, since
                every label, button and tab is set in it:
              </p>
            ),
            zh: (
              <p>
                不使用 Next 时，shadcn 从 Fontsource 安装 Montserrat 与
                Outfit，并在样式表开头引入。Montserrat
                只安装了正体，而所有标签、按钮和标签页都使用它的斜体，因此需在其引入语句下方补充引入斜体：
              </p>
            ),
          })}
        </Prose>
        <CodeBlock lang="css" title="index.css" code={fonts} />
      </DocSection>

      <DocSection
        id="dark"
        title={pick({ en: "4. The dark class", zh: "4. 暗色 class" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                zzzUI itself needs no class: its colours are the same in light
                mode and dark. shadcn/ui's own components switch with a{" "}
                <code>dark</code> class, so if you use them too, put it on{" "}
                <code>&lt;html&gt;</code>. Vite's template sets it from a
                ThemeProvider that follows the system; give it{" "}
                <code>defaultTheme="dark"</code> instead.
              </p>
            ),
            zh: (
              <p>
                zzzUI 本身不需要这个
                class：它的配色在亮色与暗色模式下相同。shadcn/ui 自带的组件通过{" "}
                <code>dark</code> class 切换明暗，如果也用到它们，就把 class
                加在 <code>&lt;html&gt;</code> 上。Vite 模板用一个跟随系统设置的
                ThemeProvider 添加这个 class，把它改为传入{" "}
                <code>defaultTheme="dark"</code> 即可。
              </p>
            ),
          })}
        </Prose>
        <div className="grid max-w-2xl gap-2">
          {roots.map((root) => (
            <div
              key={root.name}
              className="flex flex-wrap items-baseline justify-between gap-x-4 border-zero-line border-b-(length:--zero-stroke-thin) py-2 text-zero-md"
            >
              <span className="font-bold font-zero text-zero-text italic">
                {root.name}
              </span>
              <code className="font-mono text-[0.85em] text-zero-text-2">
                {root.file}
              </code>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="astro"
        title={pick({
          en: "Astro: hydrate the island",
          zh: "Astro：让岛屿可交互",
        })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  Astro renders React components to plain HTML unless you ask
                  for them on the client. Without a directive, zzzUI's
                  components look right but do nothing: a select does not open,
                  and the tab slab, measured in the browser, does not appear.
                  Give the component that holds them <code>client:load</code>:
                </p>
              </>
            ),
            zh: (
              <p>
                Astro 默认只把 React 组件渲染成静态
                HTML，除非指定在客户端运行。不加指令时，zzzUI
                的组件外观正常，却没有任何反应：下拉选择打不开，标签页的滑块需要在浏览器中测量尺寸，因此也不会出现。给包含它们的组件加上{" "}
                <code>client:load</code>：
              </p>
            ),
          })}
        </Prose>
        <CodeBlock title="src/pages/index.astro" code={astro} />
        <Prose>
          {pick({
            en: (
              <p>
                Popups render into <code>&lt;body&gt;</code>, outside the
                island; they keep their look, because the stylesheet is global.
              </p>
            ),
            zh: (
              <p>
                弹出层渲染在岛屿之外的 <code>&lt;body&gt;</code>{" "}
                中；由于样式表是全局的，外观不受影响。
              </p>
            ),
          })}
        </Prose>
      </DocSection>

      <DocSection id="next" title={pick({ en: "From here", zh: "接下来" })}>
        <Prose>
          {pick({
            en: (
              <p>
                Everything else is the same as in Next: the optional{" "}
                <Link href={link("/docs#theme")}>theme</Link>, the components,
                and the <Link href={link("/docs/faq")}>FAQ</Link> when something
                looks off.
              </p>
            ),
            zh: (
              <p>
                其余部分与 Next 相同：可选的
                <Link href={link("/docs#theme")}>主题</Link>
                、各个组件，遇到显示异常时可查阅
                <Link href={link("/docs/faq")}>常见问题</Link>。
              </p>
            ),
          })}
        </Prose>
      </DocSection>
    </>
  );
}
