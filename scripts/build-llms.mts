/**
 * Writes the docs as Markdown for agents: every docs page at its own address plus `.md`
 * (public/docs/button.md for /docs/button, public/docs.md for /docs), and all of them in one file,
 * public/llms-full.txt, in the order of the docs nav.
 *
 * Nothing is written twice by hand: each page's Markdown is read out of its page.tsx. The script
 * parses the page with the TypeScript compiler and walks the JSX it returns, taking the English
 * side of every `pick({ en, zh })`. The parts the docs are made of become their Markdown: DocHeader
 * the title and lead, DocSection a heading, Prose paragraphs and lists, Install the two commands,
 * Demo, Block and ChartDisplay the source file they show, PropsTable a table, A11ySection the keys
 * from _lib/a11y.ts. Live demos and playgrounds have no text and are left out.
 *
 * Run with `pnpm llms:build` (`pnpm build` runs it first). The output is generated and ignored by git.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import ts from "typescript";
import { A11Y } from "../src/app/[lang]/docs/_lib/a11y.ts";
import { docsNav } from "../src/app/[lang]/docs/_nav.ts";
import { CHART_TYPES } from "../src/app/[lang]/docs/charts/_catalog.ts";
import { REGISTRY_URL, SITE_URL } from "../src/lib/site.ts";

const DOCS = "src/app/[lang]/docs";
const OUT = "public";

const read = (path: string) =>
  readFileSync(path, "utf8").replace(/^"use client";\n+/, "");

const parse = (path: string) =>
  ts.createSourceFile(
    path,
    readFileSync(path, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );

/** Every page's English title and description, from src/seo/site.ts. */
const meta = new Map<string, { title: string; description: string }>();
{
  const visit = (node: ts.Node) => {
    if (ts.isObjectLiteralExpression(node)) {
      const get = (name: string) => {
        const prop = node.properties.find(
          (p): p is ts.PropertyAssignment =>
            ts.isPropertyAssignment(p) && p.name.getText() === name,
        );
        return prop && ts.isStringLiteralLike(prop.initializer)
          ? prop.initializer.text
          : undefined;
      };
      const path = get("path");
      const title = get("title");
      const description = get("description");
      if (path && title && description) meta.set(path, { title, description });
    }
    ts.forEachChild(node, visit);
  };
  visit(parse("src/seo/site.ts"));
}

/** The setup prompt in src/lib/agent-prompt.ts, which pages show by name. */
const SETUP_PROMPT = (
  /SETUP_PROMPT = `([^`]*)`/.exec(
    readFileSync("src/lib/agent-prompt.ts", "utf8"),
  )?.[1] ?? ""
).replace(/\$\{(SITE_URL|REGISTRY_URL)\}/g, (_, name: string) =>
  name === "SITE_URL" ? SITE_URL : REGISTRY_URL,
);

const charts = new Map(
  CHART_TYPES.flatMap((type) => type.charts).map((c) => [c.name, c]),
);

const standard: Record<string, string> = {
  install: "Install",
  playground: "Playground",
  examples: "Examples",
  behaviour: "Behaviour",
  accessibility: "Keyboard and accessibility",
  props: "Props",
  preview: "Preview",
};

const shownKey: Record<string, string> = {
  ArrowUp: "↑",
  ArrowDown: "↓",
  ArrowLeft: "←",
  ArrowRight: "→",
  Escape: "Esc",
};

function fence(code: string, lang = "") {
  const ticks = code.includes("```") ? "````" : "```";
  return `\n\n${ticks}${lang}\n${code.trimEnd()}\n${ticks}\n\n`;
}

function install(item: string) {
  return fence(
    `# once per project: where @zzzui items come from
pnpm dlx shadcn@latest registry add @zzzui=${REGISTRY_URL}

pnpm dlx shadcn@latest add @zzzui/${item}`,
    "bash",
  );
}

const cell = (text: string) => text.replace(/\|/g, "\\|").replace(/\n/g, " ");

/** Turns one page.tsx into Markdown. */
function pageToMarkdown(file: string, path: string) {
  const source = parse(file);

  // string constants anywhere in the file, for `code={registry}` and the like
  const consts = new Map<string, ts.Expression>();
  const collect = (node: ts.Node) => {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.initializer
    )
      consts.set(node.name.text, node.initializer);
    ts.forEachChild(node, collect);
  };
  collect(source);

  const known: Record<string, string> = {
    REGISTRY_URL,
    SITE_URL,
    SETUP_PROMPT,
  };

  const attr = (el: ts.JsxOpeningLikeElement, name: string) => {
    for (const p of el.attributes.properties)
      if (ts.isJsxAttribute(p) && p.name.getText() === name) return p;
    return undefined;
  };
  const attrValue = (el: ts.JsxOpeningLikeElement, name: string) => {
    const a = attr(el, name);
    if (!a?.initializer) return undefined;
    if (ts.isStringLiteral(a.initializer)) return a.initializer.text;
    if (ts.isJsxExpression(a.initializer) && a.initializer.expression)
      return text(a.initializer.expression);
    return undefined;
  };
  const attrExpr = (el: ts.JsxOpeningLikeElement, name: string) => {
    const a = attr(el, name);
    return a?.initializer &&
      ts.isJsxExpression(a.initializer) &&
      a.initializer.expression
      ? a.initializer.expression
      : undefined;
  };

  /** The English side of `pick({ en, zh })`, or the expression itself. */
  const english = (e: ts.Expression): ts.Expression | undefined => {
    if (
      ts.isCallExpression(e) &&
      e.expression.getText() === "pick" &&
      e.arguments[0] &&
      ts.isObjectLiteralExpression(e.arguments[0])
    ) {
      const en = e.arguments[0].properties.find(
        (p): p is ts.PropertyAssignment =>
          ts.isPropertyAssignment(p) && p.name.getText() === "en",
      );
      return en?.initializer;
    }
    return e;
  };

  /** An expression as Markdown text (inline). */
  function text(expr: ts.Expression): string {
    const e = english(expr);
    if (!e) return "";
    if (ts.isParenthesizedExpression(e)) return text(e.expression);
    if (ts.isStringLiteralLike(e)) return e.text;
    if (e.kind === ts.SyntaxKind.NullKeyword) return "";
    if (ts.isTemplateExpression(e))
      return (
        e.head.text +
        e.templateSpans.map((s) => text(s.expression) + s.literal.text).join("")
      );
    if (ts.isIdentifier(e)) {
      if (e.text in known) return known[e.text];
      const value = consts.get(e.text);
      return value ? text(value) : "";
    }
    if (ts.isCallExpression(e) && e.expression.getText() === "link")
      return `${SITE_URL}${text(e.arguments[0])}`;
    if (
      ts.isJsxElement(e) ||
      ts.isJsxSelfClosingElement(e) ||
      ts.isJsxFragment(e)
    )
      return jsx(e);
    return "";
  }

  /** JSX text, with React's whitespace rules: lines trimmed, blank lines dropped. */
  function jsxText(node: ts.JsxText) {
    const raw = node.text.replace(
      /&(lt|gt|amp|quot|apos|nbsp);/g,
      (_, name: string) =>
        ({ lt: "<", gt: ">", amp: "&", quot: '"', apos: "'", nbsp: " " })[
          name
        ] ?? "",
    );
    if (!raw.includes("\n")) return raw;
    const lines = raw.split("\n");
    return lines
      .map((line, i) => {
        let l = line;
        if (i > 0) l = l.trimStart();
        if (i < lines.length - 1) l = l.trimEnd();
        return l;
      })
      .filter((l) => l.length > 0)
      .join(" ");
  }

  function children(nodes: ts.NodeArray<ts.JsxChild>) {
    return nodes
      .map((child) => {
        if (ts.isJsxText(child)) return jsxText(child);
        if (ts.isJsxExpression(child))
          return child.expression ? text(child.expression) : "";
        return jsx(child);
      })
      .join("");
  }

  const block = (s: string) => `\n\n${s.trim()}\n\n`;

  function jsx(node: ts.Node): string {
    if (ts.isJsxFragment(node)) return children(node.children);
    if (!ts.isJsxElement(node) && !ts.isJsxSelfClosingElement(node)) return "";
    const open = ts.isJsxElement(node) ? node.openingElement : node;
    const kids = ts.isJsxElement(node) ? children(node.children) : "";
    const tag = open.tagName.getText();
    const href = attrValue(open, "href");

    switch (tag) {
      case "DocHeader":
        return block(
          `# ${attrValue(open, "title") ?? ""}\n\n${attrValue(open, "lead") ?? ""}`,
        );
      case "DocSection": {
        const id = attrValue(open, "id") ?? "";
        const title = attrValue(open, "title") ?? standard[id] ?? id;
        if (id === "playground") return "";
        return `${block(`## ${title}`)}${kids}`;
      }
      case "Prose":
      case "div":
      case "section":
      case "header":
        return block(kids);
      case "p":
        return block(kids);
      case "h3":
        return block(`### ${kids}`);
      case "ul":
      case "ol":
        return block(kids);
      case "li":
        return `\n- ${kids.trim()}`;
      case "code":
        return `\`${kids}\``;
      case "strong":
        return `**${kids}**`;
      case "em":
        return `*${kids}*`;
      case "br":
        return "\n";
      case "kbd":
        return `\`${kids}\``;
      case "Install":
        return install(attrValue(open, "item") ?? "");
      case "Demo": {
        const file = attrValue(open, "file") ?? "";
        const title = attrValue(open, "title") ?? file;
        return `${block(`### ${title}`)}${fence(read(join(DOCS, "_demos", `${file}.tsx`)), "tsx")}`;
      }
      case "Block": {
        const name = attrValue(open, "name") ?? "";
        return `${block(`The block's source, \`${name}.tsx\`:`)}${fence(read(join("src/components/blocks", `${name}.tsx`)), "tsx")}`;
      }
      case "ChartTypePage": {
        const page = meta.get(attrValue(open, "path") ?? "");
        return `${block(`# ${page?.title ?? ""}\n\n${page?.description ?? ""}`)}${kids}`;
      }
      case "ChartDisplay": {
        const name = attrValue(open, "name") ?? "";
        const chart = charts.get(name);
        return `${block(`## ${chart?.title ?? name}\n\n${chart?.description ?? ""}`)}${install(name)}${fence(read(join("src/components/charts", `${name}.tsx`)), "tsx")}`;
      }
      case "CodeBlock": {
        const code = attrValue(open, "code");
        if (!code) return "";
        const title = attrValue(open, "title");
        return `${title && !/^(terminal|Terminal)$/.test(title) ? block(`\`${title}\`:`) : ""}${fence(code, attrValue(open, "lang") ?? "tsx")}`;
      }
      case "PropsTable": {
        const part = attrValue(open, "part") ?? "";
        const rows = attrExpr(open, "rows");
        let table = "";
        if (rows && ts.isArrayLiteralExpression(rows) && rows.elements.length) {
          table =
            "| Prop | Type | Default | Description |\n| --- | --- | --- | --- |\n";
          for (const row of rows.elements) {
            if (!ts.isObjectLiteralExpression(row)) continue;
            const field = (name: string) => {
              const p = row.properties.find(
                (q): q is ts.PropertyAssignment =>
                  ts.isPropertyAssignment(q) && q.name.getText() === name,
              );
              return p ? text(p.initializer) : "";
            };
            const def = field("default");
            table += `| \`${cell(field("name"))}\` | \`${cell(field("type"))}\` | ${def ? `\`${cell(def)}\`` : "—"} | ${cell(field("description"))} |\n`;
          }
        }
        const base = attrExpr(open, "base");
        let also = "";
        if (base && ts.isObjectLiteralExpression(base)) {
          const get = (name: string) => {
            const p = base.properties.find(
              (q): q is ts.PropertyAssignment =>
                ts.isPropertyAssignment(q) && q.name.getText() === name,
            );
            return p ? text(p.initializer) : "";
          };
          also = `Also takes every prop of Base UI's [${get("name")}](${get("href")}).`;
        }
        return block(`### ${part}\n\n${table}\n${also}`);
      }
      case "A11ySection": {
        const entry = A11Y[attrValue(open, "slug") ?? ""];
        if (!entry) return "";
        let out = "## Keyboard and accessibility\n\n";
        if (entry.keys.length) {
          out += "| Key | What it does |\n| --- | --- |\n";
          for (const row of entry.keys) {
            const keys = row.keys
              .map((combo) =>
                combo
                  .split("+")
                  .map((k) => `\`${shownKey[k] ?? k}\``)
                  .join(" + "),
              )
              .join(" / ");
            out += `| ${cell(keys)} | ${cell(row.en)} |\n`;
          }
        }
        if (entry.notes.length)
          out += `\n${entry.notes.map((n) => `- ${n.en}`).join("\n")}\n`;
        return block(out);
      }
      case "JsonLd":
        return "";
      default:
        // links, whatever their component; any other component is a live demo, with no text worth keeping
        if (href !== undefined) {
          const url = href.startsWith("/") ? `${SITE_URL}${href}` : href;
          return `[${kids.trim()}](${url})`;
        }
        if (/^[a-z]/.test(tag)) return kids;
        return "";
    }
  }

  // the JSX the default export returns
  let body = "";
  const findReturn = (node: ts.Node) => {
    if (body) return;
    if (ts.isReturnStatement(node) && node.expression) {
      let e = node.expression;
      while (ts.isParenthesizedExpression(e)) e = e.expression;
      if (
        ts.isJsxElement(e) ||
        ts.isJsxFragment(e) ||
        ts.isJsxSelfClosingElement(e)
      )
        body = jsx(e);
    }
    ts.forEachChild(node, findReturn);
  };
  for (const statement of source.statements)
    if (
      ts.isFunctionDeclaration(statement) &&
      statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword)
    )
      findReturn(statement);

  // the changelog page lists CHANGELOG.md, which is Markdown already
  if (path === "/docs/changelog")
    body = `# Changelog\n\n${readFileSync("CHANGELOG.md", "utf8").replace(/^# Changelog\n+/, "")}`;

  // an overview lists its section's pages from data; list them from the nav instead
  const group = docsNav.find(
    (g) => g.pages[0]?.href === path && g.pages[0].title === "Overview",
  );
  if (group)
    body += block(
      `## Pages\n\n${group.pages
        .slice(1)
        .map(
          (p) =>
            `- [${p.title}](${SITE_URL}${p.href}.md): ${meta.get(p.href)?.description ?? ""}`,
        )
        .join("\n")}`,
    );

  const url = `${SITE_URL}${path}`;
  return `${dropEmptySections(
    body
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim(),
  )}\n\n---\n\nThis page on the web: ${url}\nAll of zzzUI's docs for agents: ${SITE_URL}/llms.txt\n`;
}

/** A heading with nothing under it before the next heading of its level or higher (a list drawn from data) goes. */
function dropEmptySections(markdown: string) {
  const lines = markdown.split("\n");
  const level = (line: string) => /^(#{1,6}) /.exec(line)?.[1].length ?? 0;
  let fenced = false;
  const keep = lines.map((line, i) => {
    if (line.startsWith("```")) fenced = !fenced;
    const own = fenced ? 0 : level(line);
    if (!own) return true;
    for (let j = i + 1; j < lines.length; j++) {
      if (lines[j].trim() === "") continue;
      const next = level(lines[j]);
      return !(next && next <= own);
    }
    return false;
  });
  return lines
    .filter((_, i) => keep[i])
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");
}

// every page the docs nav lists, in its order
const pages = docsNav.flatMap((group) => group.pages.map((p) => p.href));
const written: string[] = [];
for (const path of pages) {
  const file = join(DOCS, path.replace(/^\/docs/, ""), "page.tsx");
  const markdown = pageToMarkdown(file, path);
  const out = join(OUT, `${path}.md`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, markdown);
  written.push(markdown);
}

writeFileSync(
  join(OUT, "llms-full.txt"),
  `# zzzUI: the full docs

> A dark-only, game-UI component library for React, built on shadcn and Base UI and installed from a shadcn registry. Every docs page follows, in the order of the docs nav. The index of the same pages: ${SITE_URL}/llms.txt

${written.map((m) => m.replace(/\n---\n\nThis page on the web: (\S+)\n.*\n$/, "\n\nSource: $1\n")).join("\n\n---\n\n")}`,
);

console.log(`llms: ${pages.length} pages as Markdown, and llms-full.txt`);
