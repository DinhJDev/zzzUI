import Link from "next/link";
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
          en: "Coding agents can read zzzUI's docs, browse and install its components through shadcn's MCP server, and follow its rules from your AGENTS.md. Three steps, each optional.",
          zh: "AI 编程助手可以读取 zzzUI 的文档，通过 shadcn 的 MCP 服务器浏览并安装组件，再按照项目 AGENTS.md 中的规则使用它们。下面三步都可以按需选用。",
        })}
      />

      <DocSection
        id="llms"
        title={pick({ en: "Point it at llms.txt", zh: "让它读取 llms.txt" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                <a href="/llms.txt">llms.txt</a> lists every page of these docs
                with a line on what it covers: components, blocks, charts,
                guides and the registry index. It is plain text, built from the
                same page list as the sitemap, so it is never out of date. Give
                an agent its address, or paste it into a prompt, and it knows
                where to look before it writes any code.
              </p>
            ),
            zh: (
              <p>
                <a href="/llms.txt">llms.txt</a>{" "}
                列出了这套文档的每一页，并用一行文字说明各页的内容，涵盖组件、代码块、图表、指南和
                registry
                索引。它是纯文本，与站点地图由同一份页面列表生成，因此始终与文档同步。把它的地址交给
                AI 编程助手，或直接贴进提示词，它在动手写代码前就知道该查哪里。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={`${SITE_URL}/llms.txt`} lang="txt" title="llms.txt" />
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
