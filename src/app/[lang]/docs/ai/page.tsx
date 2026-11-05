import Link from "next/link";
import { SETUP_PROMPT } from "@/lib/agent-prompt";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { REGISTRY_URL, SITE_URL } from "@/lib/site";
import { docGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { CodeBlock } from "../_components/code-block";
import { DocHeader, DocSection, Prose } from "../_components/doc";

export const generateMetadata = metadataFor("/docs/ai");

const registry = `{
  "registries": {
    "@zzzui": "${REGISTRY_URL}"
  }
}`;

const codex = `[mcp_servers.shadcn]
command = "npx"
args = ["shadcn@latest", "mcp"]`;

const prompts = `Show me the components in the @zzzui registry
Add @zzzui/button, @zzzui/tabs and @zzzui/select
Build a settings screen from the @zzzui/settings-menu block`;

const agents = `## UI: zzzUI

- Components come from the @zzzui shadcn registry:
  \`pnpm dlx shadcn@latest add @zzzui/<name>\`. Its docs, page by page:
  ${SITE_URL}/llms.txt
- Dark only. Never add a light theme or \`dark:\` variants.
- Colours, sizes, outlines and timings come from zzzUI's tokens (\`--zero-*\`,
  utilities such as \`bg-zero-accent\`, \`h-zero-md\`), never raw hex or px.
- Buttons, inputs, tabs and badges are slabs sized by height: use their
  \`size\` prop instead of setting a height.
- Corners: set \`data-zero-radius\` on <html> once (none, sm, md, lg, full);
  never round a component by hand. Live active controls: \`data-zero-live\`.
- Text a component says by itself (screen-reader sentences, close buttons)
  comes from its \`labels\` or \`label\` props: translate it there.
- Headings that carry content stay level; \`tilt\` is for short display
  lettering only.`;

export default async function AiPage({ params }: LangProps) {
  await enter(params);
  return (
    <>
      <JsonLd data={docGraph("/docs/ai")} />
      <DocHeader
        title={pick({
          en: "Use zzzUI with AI agents",
          zh: "在 AI 编程助手中使用 zzzUI",
        })}
        lead={pick({
          en: "zzzUI is written to be used through a coding agent: one prompt sets it up, every docs page is also Markdown, shadcn's MCP server browses and installs it, and a few lines in AGENTS.md keep the agent on zzzUI's tokens.",
          zh: "zzzUI 从一开始就考虑了 AI 编程助手的使用方式：一段提示词即可完成安装，每页文档都有 Markdown 版本，shadcn 的 MCP 服务器可以浏览并安装组件，AGENTS.md 中的几行规则让 AI 编程助手始终使用 zzzUI 的设计 token。",
        })}
      />

      <DocSection
        id="prompt"
        title={pick({
          en: "One prompt sets it up",
          zh: "一段提示词完成安装",
        })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                Paste this into Claude Code, Cursor, Codex or any agent that can
                run commands in your project. It adds the registry, the theme
                and a first component, loads the true italic, and copies the
                rules below into your <code>AGENTS.md</code>. The same prompt is
                on the home page and in{" "}
                <Link href={link("/docs")}>Getting started</Link>.
              </p>
            ),
            zh: (
              <p>
                把这段提示词粘贴给 Claude Code、Cursor、Codex
                等能在项目中执行命令的 AI 编程助手。它会添加
                registry、主题和第一个组件，加载真正的斜体，并把下文的规则写进{" "}
                <code>AGENTS.md</code>。首页和
                <Link href={link("/docs")}>快速开始</Link>
                里也是同一段提示词。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock
          code={SETUP_PROMPT}
          lang="md"
          title="prompt"
          className="[&_pre]:whitespace-pre-wrap"
        />
      </DocSection>

      <DocSection
        id="llms"
        title={pick({
          en: "Let it read the docs",
          zh: "让它先读文档",
        })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  <a href="/llms.txt">llms.txt</a> lists every page of these
                  docs with a line on what it covers: components, blocks,
                  charts, guides and the registry index. It is built from the
                  same page list as the sitemap, so it is never out of date.
                </p>
                <p>
                  Every docs page is also plain Markdown at its address plus{" "}
                  <code>.md</code>: the description, the install command, each
                  example's source, the keys and the props. The buttons at the
                  top of each page copy it, or open it in Claude or ChatGPT.{" "}
                  <a href="/llms-full.txt">llms-full.txt</a> is all of them in
                  one file, for tools that read a whole file at once.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  <a href="/llms.txt">llms.txt</a>{" "}
                  列出了这套文档的每一页，并用一行文字说明各页的内容，涵盖组件、代码块、图表、指南和
                  registry
                  索引。它与站点地图由同一份页面列表生成，始终与文档同步。
                </p>
                <p>
                  每页文档还有纯 Markdown 版本，地址末尾加上 <code>.md</code>{" "}
                  即可，内容包括说明、安装命令、每个示例的源码、按键与属性。每页顶部的按钮可以复制这份
                  Markdown，或在 Claude、ChatGPT 中直接打开。
                  <a href="/llms-full.txt">llms-full.txt</a>{" "}
                  把所有页面合为一个文件，适合一次读入整个文件的工具。
                </p>
              </>
            ),
          })}
        </Prose>
        <CodeBlock
          code={`${SITE_URL}/llms.txt
${SITE_URL}/docs/button.md
${SITE_URL}/llms-full.txt`}
          lang="txt"
          title={pick({ en: "Addresses", zh: "地址" })}
        />
      </DocSection>

      <DocSection
        id="mcp"
        title={pick({
          en: "Browse and install through MCP",
          zh: "通过 MCP 浏览和安装组件",
        })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  shadcn ships an MCP server that reads the registries in your{" "}
                  <code>components.json</code>, so once <code>@zzzui</code> is
                  there (the first step of{" "}
                  <Link href={link("/docs")}>Getting started</Link> puts it
                  there) an agent can search zzzUI's items and install them by
                  name. Set the server up for your client with one command;
                  Claude Code, Cursor, VS Code and OpenCode are covered, and
                  Codex takes a few lines in <code>~/.codex/config.toml</code>{" "}
                  instead. Restart the client and the shadcn server is listed.
                </p>
              </>
            ),
            zh: (
              <p>
                shadcn 自带一个 MCP 服务器，会读取 <code>components.json</code>{" "}
                中登记的 registry。只要其中有 <code>@zzzui</code>（
                <Link href={link("/docs")}>快速开始</Link>
                的第一步就会加上），AI 编程助手就能搜索 zzzUI
                的条目，并按名称安装。一条命令即可为所用的客户端配置好这个服务器，支持
                Claude Code、Cursor、VS Code 和 OpenCode；Codex 则需要在{" "}
                <code>~/.codex/config.toml</code>{" "}
                中手动添加几行。重启客户端后，就能在服务器列表里看到 shadcn。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={registry} lang="json" title="components.json" />
        <CodeBlock
          code="pnpm dlx shadcn@latest mcp init --client claude"
          lang="bash"
          title={pick({ en: "Terminal", zh: "终端" })}
        />
        <CodeBlock code={codex} lang="toml" title="~/.codex/config.toml" />
        <Prose>
          {pick({
            en: <p>Then ask in plain words:</p>,
            zh: <p>之后直接用自然语言提出需求即可：</p>,
          })}
        </Prose>
        <CodeBlock
          code={prompts}
          lang="txt"
          title={pick({ en: "Prompts", zh: "提示词" })}
        />
      </DocSection>

      <DocSection
        id="agents"
        title={pick({
          en: "Give it zzzUI's rules",
          zh: "把 zzzUI 的规则交给它",
        })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                An agent left to itself reaches for raw colours, hand-set
                heights and a light theme. Paste these lines into your project's{" "}
                <code>AGENTS.md</code> (or <code>CLAUDE.md</code>, or your
                editor's rules file) and it builds with zzzUI's tokens and
                presets instead. Change them to fit your project.
              </p>
            ),
            zh: (
              <p>
                不加约束时，AI
                编程助手往往会直接写颜色值、手动设定高度，甚至加上浅色主题。把下面几行贴进项目的{" "}
                <code>AGENTS.md</code>（或 <code>CLAUDE.md</code>
                、编辑器的规则文件），它就会改用 zzzUI 的设计 token
                和预设来构建界面。这几行可按项目实际情况修改。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={agents} lang="md" title="AGENTS.md" />
      </DocSection>
    </>
  );
}
