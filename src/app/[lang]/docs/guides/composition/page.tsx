import Link from "next/link";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { guideGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { CodeBlock } from "../../_components/code-block";
import { Demo } from "../../_components/demo";
import { DocHeader, DocSection, Prose } from "../../_components/doc";
import CompositionLinks from "../../_demos/composition-links";
import CompositionOwn from "../../_demos/composition-own";

export const generateMetadata = metadataFor("/docs/guides/composition");

const linkButton = `import Link from "next/link";
import { buttonVariants } from "@/components/zero/button";

<Link href="/jobs" className={buttonVariants({ variant: "secondary" })}>
  Open the job board
</Link>`;

const buttonAsLink = `// only for a link that should be announced as a button
<Button nativeButton={false} render={<Link href="/jobs" />}>
  Open the job board
</Button>`;

const twoForms = `// an element: the component's props are merged into it
<BreadcrumbLink render={<Link href="/districts" />}>Districts</BreadcrumbLink>

// a function: you spread the props yourself
<Item render={(props) => <Link href="/drivers/mara" {...props} />}>
  <ItemContent>
    <ItemTitle>Mara K.</ItemTitle>
  </ItemContent>
</Item>`;

const sidebar = `"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CrateIcon } from "@/components/zero/icons";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/zero/sidebar";

export function JobsNav() {
  const pathname = usePathname();
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          render={<Link href="/jobs" />}
          isActive={pathname === "/jobs"}
          tooltip="Jobs"
        >
          <CrateIcon />
          <span>Jobs</span>
        </SidebarMenuButton>
        <SidebarMenuSub>
          <SidebarMenuSubItem>
            <SidebarMenuSubButton
              render={<Link href="/jobs/night" />}
              isActive={pathname === "/jobs/night"}
            >
              Night shift
            </SidebarMenuSubButton>
          </SidebarMenuSubItem>
        </SidebarMenuSub>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}`;

const triggers = `<Dialog>
  <DialogTrigger render={<Button variant="secondary" />}>
    Take the job
  </DialogTrigger>
  <DialogContent>…</DialogContent>
</Dialog>

// two parts on one element: a tooltip on a dialog's trigger
<Dialog>
  <Tooltip>
    <TooltipTrigger
      render={
        <DialogTrigger
          render={<Button variant="ghost" aria-label="Job details" />}
        />
      }
    >
      <InfoIcon />
    </TooltipTrigger>
    <TooltipContent>Job details</TooltipContent>
  </Tooltip>
  <DialogContent>…</DialogContent>
</Dialog>`;

const stateClasses = `// state is written as data-* attributes: style it with Tailwind's data variants
<SidebarMenuButton isActive className="data-active:font-black">…</SidebarMenuButton>
<Toggle className="data-pressed:text-zero-ink">…</Toggle>

// the render function gets the state as its second argument
<Toggle
  aria-label="Show the route on the map"
  render={(props, state) => (
    <button {...props}>{state.pressed ? <EyeIcon /> : <EyeOffIcon />}</button>
  )}
/>`;

const ownLink = `import type { ComponentProps } from "react";

// takes the props and spreads them on its element; ref is one of them in React 19
function RouteLink({ to, ...props }: ComponentProps<"a"> & { to: string }) {
  return <a href={\`/routes/\${to}\`} {...props} />;
}

<BreadcrumbLink render={<RouteLink to="north-gate" />}>North gate</BreadcrumbLink>`;

export default async function CompositionGuide({ params }: LangProps) {
  await enter(params);
  return (
    <>
      <JsonLd data={guideGraph("/docs/guides/composition", "2026-11-04")} />
      <DocHeader
        title={pick({
          en: "Compose zzzUI components with render",
          zh: "用 render 组合 zzzUI 组件",
        })}
        lead={pick({
          en: "Base UI's render prop lets a zzzUI component draw itself onto another element or component: a router's link, a Button under a dialog's trigger, a heading of the right level. Here is how it works, the cases you will meet, and how to give a component of your own the same prop.",
          zh: "借助 Base UI 的 render 属性，zzzUI 组件可以把自身的样式与行为套用到另一个元素或组件上：路由库的链接、对话框触发器里的 Button、层级合适的标题。本指南说明它的工作方式、常见的用法，以及如何让自己的组件也支持这个属性。",
        })}
      />

      <DocSection
        id="link-button"
        title={pick({
          en: "A link that looks like a Button",
          zh: "外观像 Button 的链接",
        })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  zzzUI's Button is Base UI's Button with zzzUI's classes, and
                  it keeps button semantics on whatever it renders. For a link
                  that should look like a Button, draw the link with{" "}
                  <code>buttonVariants</code>: the same slab, press, sheen and
                  focus frame, and screen readers still hear a link.
                  PaginationLink is built this way.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  zzzUI 的 Button 即带有 zzzUI 样式的 Base UI
                  Button，无论渲染成什么元素，都保留按钮的语义。如果只是想让链接看起来像
                  Button，用 <code>buttonVariants</code>{" "}
                  为链接添加样式即可：斜切块、按下反馈、高光和焦点框都与 Button
                  相同，读屏软件读出的仍是链接。PaginationLink 就是这样实现的。
                </p>
              </>
            ),
          })}
        </Prose>
        <CodeBlock code={linkButton} />
        <Demo
          file="composition-links"
          title={pick({
            en: "Links drawn as Buttons, a breadcrumb on next/link",
            zh: "按 Button 样式绘制的链接，以及使用 next/link 的面包屑",
          })}
        >
          <CompositionLinks />
        </Demo>
        <Prose>
          {pick({
            en: (
              <p>
                Rendering the Button itself as a link takes{" "}
                <code>nativeButton=&#123;false&#125;</code>. Without it, Base UI
                puts <code>type="button"</code> on the anchor and, in
                development, logs that it expected a native{" "}
                <code>&lt;button&gt;</code>. With it, the anchor gets{" "}
                <code>role="button"</code> and Space activates it, so it is
                announced as a button. Base UI advises against this for links;
                keep it for the rare link that really acts as a button.
              </p>
            ),
            zh: (
              <p>
                如果把 Button 本身渲染成链接，需要设置{" "}
                <code>nativeButton=&#123;false&#125;</code>。不设置时，Base UI
                会在 <code>a</code> 元素上加上 <code>type="button"</code>
                ，并在开发环境中报错，提示它需要原生的{" "}
                <code>&lt;button&gt;</code>。设置之后，<code>a</code> 元素会带上{" "}
                <code>role="button"</code>
                ，按空格键也能触发，读屏软件因此会把它读作按钮。Base UI
                不建议对链接这样做；只有在链接确实承担按钮的作用时才使用。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={buttonAsLink} />
      </DocSection>

      <DocSection
        id="render"
        title={pick({ en: "What render does", zh: "render 的作用" })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  Every component built on a Base UI part takes{" "}
                  <code>render</code>, and so do the parts zzzUI renders with
                  Base UI's <code>useRender</code>: Badge, BubbleContent,
                  BreadcrumbLink, Item, Marker, PaginationLink,
                  AttachmentTrigger, SidebarInset, SidebarMenuButton and
                  SidebarMenuSubButton. It takes one of two things.
                </p>
                <ul>
                  <li>
                    <strong>An element.</strong> The component's props are
                    merged into it: class names are joined, both sides' event
                    handlers run, and for any other prop the element's own value
                    wins. The children come from the component. A ref on either
                    one reaches the DOM node.
                  </li>
                  <li>
                    <strong>A function</strong> of the props and the component's
                    state, returning the element. You spread the props yourself,
                    and can choose what to render from the state.
                  </li>
                </ul>
              </>
            ),
            zh: (
              <>
                <p>
                  所有基于 Base UI 部件的组件都接受 <code>render</code>；zzzUI
                  用 Base UI 的 <code>useRender</code>{" "}
                  渲染的部件也一样：Badge、BubbleContent、BreadcrumbLink、Item、Marker、PaginationLink、AttachmentTrigger、SidebarInset、SidebarMenuButton
                  和 SidebarMenuSubButton。它接受以下两种值之一。
                </p>
                <ul>
                  <li>
                    <strong>一个元素。</strong>
                    组件的属性会合并到这个元素上：类名拼接在一起，双方的事件处理函数都会执行，其余属性以元素自身的值为准。子元素来自组件。无论
                    ref 写在组件上还是元素上，都会指向同一个 DOM 节点。
                  </li>
                  <li>
                    <strong>一个函数</strong>
                    ，参数是属性和组件的状态，返回要渲染的元素。属性需要自己展开，也可以根据状态决定渲染的内容。
                  </li>
                </ul>
              </>
            ),
          })}
        </Prose>
        <CodeBlock code={twoForms} />
      </DocSection>

      <DocSection
        id="router"
        title={pick({
          en: "Your router in a Sidebar or a Breadcrumb",
          zh: "在 Sidebar 和 Breadcrumb 中使用路由库",
        })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                SidebarMenuButton is a <code>&lt;button&gt;</code> and
                SidebarMenuSubButton an <code>&lt;a&gt;</code>; give either a
                router's link through <code>render</code> and mark the page
                being shown with <code>isActive</code>, which fills the row and
                sets <code>aria-current="page"</code>. While the sidebar is
                folded to icons, a row with <code>tooltip</code> is rendered
                through TooltipTrigger with your link still as its element.
                BreadcrumbLink and PaginationLink take a link the same way, and
                NavigationMenuLink is Base UI's Link part.
              </p>
            ),
            zh: (
              <p>
                SidebarMenuButton 默认渲染为 <code>&lt;button&gt;</code>
                ，SidebarMenuSubButton 默认渲染为 <code>&lt;a&gt;</code>
                ；两者都可以通过 <code>render</code> 换成路由库的链接组件，并用{" "}
                <code>isActive</code> 标记当前显示的页面：该行填充强调色，并设置{" "}
                <code>aria-current="page"</code>。侧边栏折叠为图标栏时，带{" "}
                <code>tooltip</code> 的行会经由 TooltipTrigger
                渲染，最终的元素仍是你传入的链接。BreadcrumbLink 和
                PaginationLink 的用法相同，NavigationMenuLink 本身就是 Base UI
                的 Link 部件。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={sidebar} title="jobs-nav.tsx" />
      </DocSection>

      <DocSection
        id="triggers"
        title={pick({
          en: "A Button as a trigger",
          zh: "用 Button 作触发器",
        })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                The triggers and closes of dialogs, popovers, menus, sheets and
                drawers render a plain button; hand them a zzzUI Button and it
                takes their behaviour. When one element has to be two parts at
                once, nest the renders: the outer part renders the inner one,
                which renders the Button.
              </p>
            ),
            zh: (
              <p>
                对话框、Popover、菜单、Sheet 和 Drawer
                的触发器与关闭按钮默认渲染为普通按钮；把 zzzUI 的 Button
                传给它们，Button
                就会获得相应的行为。需要让同一个元素同时充当两个部件时，可以嵌套
                render：外层部件渲染内层部件，内层部件再渲染 Button。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={triggers} />
      </DocSection>

      <DocSection
        id="state"
        title={pick({ en: "Styling by state", zh: "按状态设置样式" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                Base UI writes each part's state as <code>data-*</code>{" "}
                attributes (<code>data-pressed</code>, <code>data-checked</code>
                , <code>data-disabled</code>, <code>data-popup-open</code>), and
                zzzUI's own parts write theirs from <code>useRender</code>'s
                state (<code>data-active</code> on a sidebar row or the current
                page link). Style them with Tailwind's data variants. Base UI
                also accepts <code>className</code> as a function of the state,
                but zzzUI's components join <code>className</code> with their
                own classes through <code>cn</code>, which drops a function: use
                the attributes, or the state passed to a <code>render</code>{" "}
                function.
              </p>
            ),
            zh: (
              <p>
                Base UI 会把各部件的状态写成 <code>data-*</code> 属性（
                <code>data-pressed</code>、<code>data-checked</code>、
                <code>data-disabled</code>、<code>data-popup-open</code>
                ），zzzUI 自己的部件则根据 <code>useRender</code>{" "}
                的状态写入相应属性（侧边栏的行、当前页的分页链接带有{" "}
                <code>data-active</code>）。用 Tailwind 的 data
                变体为它们设置样式即可。Base UI 的 <code>className</code>{" "}
                也可以是一个以状态为参数的函数，但 zzzUI 的组件会用{" "}
                <code>cn</code> 把 <code>className</code>{" "}
                与自身的类名合并，函数会在这一步被丢弃：请改用这些属性，或者{" "}
                <code>render</code> 函数收到的状态。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={stateClasses} />
      </DocSection>

      <DocSection
        id="own"
        title={pick({
          en: "A component of your own with useRender",
          zh: "用 useRender 编写自己的组件",
        })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  Badge (<code>components/zero/badge.tsx</code>) is the model:
                  one call to <code>useRender</code>, its props built with{" "}
                  <code>mergeProps</code>.
                </p>
                <ul>
                  <li>
                    Type the props with{" "}
                    <code>useRender.ComponentProps&lt;"span"&gt;</code>: the
                    element's attributes, <code>ref</code> and{" "}
                    <code>render</code>. In React 19 the ref is an ordinary prop
                    and <code>useRender</code> attaches it; no{" "}
                    <code>forwardRef</code>.
                  </li>
                  <li>
                    Take <code>className</code> out and pass it through{" "}
                    <code>cn</code> with your own classes.{" "}
                    <code>mergeProps</code> only joins class strings; it does
                    not settle a conflict between two of them, and zzzUI's{" "}
                    <code>cn</code> does, knowing its type scale.
                  </li>
                  <li>
                    Your defaults go first and the caller's props after: in{" "}
                    <code>mergeProps</code> a later object wins, except that
                    every event handler runs (the last one first) and{" "}
                    <code>style</code> objects merge.
                  </li>
                  <li>
                    Each key of <code>state</code> becomes a <code>data-*</code>{" "}
                    attribute: <code>true</code> writes it empty, a string
                    writes its value, <code>false</code> leaves it out. zzzUI
                    passes <code>slot</code> this way, which gives each of these
                    parts its <code>data-slot</code>.
                  </li>
                  <li>
                    Turned into a link or a button, a span can be pointed at and
                    focused; give it the hover and the focus frame on the
                    element itself, as Badge does, so they come along to
                    whatever it renders.
                  </li>
                </ul>
              </>
            ),
            zh: (
              <>
                <p>
                  可以参照 Badge（<code>components/zero/badge.tsx</code>
                  ）：调用一次 <code>useRender</code>，属性用{" "}
                  <code>mergeProps</code> 合并。
                </p>
                <ul>
                  <li>
                    用 <code>useRender.ComponentProps&lt;"span"&gt;</code>{" "}
                    声明属性类型，其中包括元素的 HTML 属性、<code>ref</code> 和{" "}
                    <code>render</code>。React 19 中 ref 是普通属性，由{" "}
                    <code>useRender</code> 挂到元素上，不需要{" "}
                    <code>forwardRef</code>。
                  </li>
                  <li>
                    单独取出 <code>className</code>，与组件自身的类名一起交给{" "}
                    <code>cn</code>。<code>mergeProps</code>{" "}
                    只会拼接类名字符串，不处理类名之间的冲突；zzzUI 的{" "}
                    <code>cn</code> 能处理冲突，并且识别 zzzUI 的字号阶梯。
                  </li>
                  <li>
                    默认属性放在前面，调用方的属性放在后面：在{" "}
                    <code>mergeProps</code>{" "}
                    中，靠后的对象优先；例外是事件处理函数全部执行（最后一个最先执行），
                    <code>style</code> 对象合并。
                  </li>
                  <li>
                    <code>state</code> 的每个键都会写成一个 <code>data-*</code>{" "}
                    属性：值为 <code>true</code>{" "}
                    时写入空值，为字符串时写入该字符串，为 <code>false</code>{" "}
                    时不写入。zzzUI 就是这样传入 <code>slot</code>
                    ，为这些部件写上 <code>data-slot</code>。
                  </li>
                  <li>
                    span
                    渲染成链接或按钮后，就能被指针指向、获得焦点；悬停样式和焦点框要像
                    Badge 那样写在元素本身上，这样渲染成其他元素时才会一并保留。
                  </li>
                </ul>
              </>
            ),
          })}
        </Prose>
        <Demo
          file="composition-own"
          title={pick({
            en: "A stamp that can be a link",
            zh: "可以渲染成链接的印章",
          })}
        >
          <CompositionOwn />
        </Demo>
      </DocSection>

      <DocSection
        id="pitfalls"
        title={pick({ en: "Pitfalls", zh: "注意事项" })}
      >
        <Prose>
          {pick({
            en: (
              <ul>
                <li>
                  <strong>A component in render must pass the props on.</strong>{" "}
                  It receives the merged props, ref included, and has to spread
                  them on its DOM element; otherwise the classes, handlers and
                  ref go nowhere.
                </li>
                <li>
                  <strong>Pass an element or an inline function</strong>, not a
                  component (<code>render=&#123;RouteLink&#125;</code>). Base UI
                  calls the function directly rather than as a component, which
                  can break the rules of hooks, and warns in development when
                  the function's name is capitalised.
                </li>
                <li>
                  <strong>Keep the element's tag sensible.</strong> A part built
                  on Base UI's Button expects a <code>&lt;button&gt;</code>{" "}
                  unless told otherwise with{" "}
                  <code>nativeButton=&#123;false&#125;</code>, and Base UI warns
                  in development when the two disagree.
                </li>
                <li>
                  <strong>The element's props win.</strong> Apart from class
                  names, style and event handlers, a prop set on the element you
                  pass replaces the component's: an <code>aria-current</code> or
                  a <code>role</code> on your link overrides the one the
                  component sets.
                </li>
              </ul>
            ),
            zh: (
              <ul>
                <li>
                  <strong>传给 render 的组件必须转发属性。</strong>
                  它会收到合并后的属性（包括 ref），必须把这些属性展开到自己的
                  DOM 元素上，否则类名、事件处理函数和 ref 都会失效。
                </li>
                <li>
                  <strong>传入元素或内联函数</strong>
                  ，不要直接传组件（<code>render=&#123;RouteLink&#125;</code>
                  ）。Base UI
                  把它当作普通函数直接调用，而不是作为组件渲染，可能违反 Hooks
                  规则；函数名以大写字母开头时，开发环境中会给出警告。
                </li>
                <li>
                  <strong>使用相符的元素标签。</strong>基于 Base UI Button
                  的部件默认要求渲染 <code>&lt;button&gt;</code>，除非用{" "}
                  <code>nativeButton=&#123;false&#125;</code>{" "}
                  另行说明；两者不一致时，开发环境中会给出警告。
                </li>
                <li>
                  <strong>元素上的属性优先。</strong>
                  除类名、style
                  和事件处理函数外，写在传入元素上的属性会覆盖组件设置的同名属性：链接上的{" "}
                  <code>aria-current</code> 或 <code>role</code>{" "}
                  会取代组件自己设置的值。
                </li>
              </ul>
            ),
          })}
        </Prose>
        <CodeBlock code={ownLink} />
        <Prose>
          {pick({
            en: (
              <p>
                For the props of each part, see its page, such as{" "}
                <Link href={link("/docs/sidebar")}>Sidebar</Link> or{" "}
                <Link href={link("/docs/breadcrumb")}>Breadcrumb</Link>.
              </p>
            ),
            zh: (
              <p>
                各部件的属性见对应的组件页，例如{" "}
                <Link href={link("/docs/sidebar")}>Sidebar</Link> 和{" "}
                <Link href={link("/docs/breadcrumb")}>Breadcrumb</Link>。
              </p>
            ),
          })}
        </Prose>
      </DocSection>
    </>
  );
}
