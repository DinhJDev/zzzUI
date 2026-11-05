import { REGISTRY_URL, SITE_URL } from "@/lib/site";

/**
 * The one prompt that sets zzzUI up through a coding agent (Claude Code, Cursor, Codex…). The home
 * page, Getting started, the AI page and the README all hand out this same text; it stays in
 * English, like the rest of what agents read (llms.txt, the .md pages).
 */
export const SETUP_PROMPT = `Set up zzzUI in this project. zzzUI is a dark, game-UI React component library installed from a shadcn registry. Its docs for agents: ${SITE_URL}/llms.txt (every docs page is also Markdown at its address plus .md).

1. If there is no components.json, set up shadcn first (zzzUI needs Tailwind CSS v4 and React 19): pnpm dlx shadcn@latest init
2. Add the registry: pnpm dlx shadcn@latest registry add @zzzui=${REGISTRY_URL}
3. Install the theme and a first component: pnpm dlx shadcn@latest add @zzzui/theme @zzzui/button
4. Load Montserrat's true italic as ${SITE_URL}/docs.md says (outside Next.js: ${SITE_URL}/docs/frameworks.md).
5. Copy the rules from ${SITE_URL}/docs/ai.md (the AGENTS.md block) into this project's AGENTS.md or CLAUDE.md.

Use this project's package manager in place of pnpm dlx. Before using a component, read its page, such as ${SITE_URL}/docs/button.md.`;

/** The Markdown twin of a docs address: /docs/button and /zh/docs/button → /docs/button.md. */
export function markdownPath(pathname: string) {
  return `${pathname.replace(/^\/zh(?=\/|$)/, "").replace(/\/$/, "")}.md`;
}
