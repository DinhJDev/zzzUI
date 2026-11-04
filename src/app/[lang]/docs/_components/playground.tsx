"use client";

import { type ReactNode, useId, useState } from "react";
import { Input } from "@/components/zero/input";
import { Slider } from "@/components/zero/slider";
import { Switch } from "@/components/zero/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/zero/toggle-group";
import { CopyButton } from "./copy-button";

/*
 * A component with dials beside it: each control sets one prop, the preview shows the result, and
 * the code below is the JSX for exactly what is shown, props at their defaults left out. The code
 * is written here as tokens (the page's code blocks are coloured on the server, and these change
 * as you turn the dials), in the same colours as highlight.ts.
 */

type Enum = {
  type: "enum";
  name: string;
  options: readonly string[];
  initial: string;
};
type Flag = { type: "flag"; name: string; initial?: boolean };
type Text = { type: "text"; name: string; initial: string };
type Range = {
  type: "range";
  name: string;
  min: number;
  max: number;
  step: number;
  initial: number;
};

export type Control = Enum | Flag | Text | Range;
export type Values = Record<string, string | number | boolean>;

/** A JSX element to print: props left undefined (or false) are not written. */
export type Jsx = {
  tag: string;
  props?: Record<
    string,
    string | number | boolean | { expr: string } | undefined
  >;
  children?: (Jsx | string)[];
};

/** The corner presets, offered on every playground: set on the preview as on <html>. */
const corners = ["none", "sm", "md", "lg", "full"] as const;

export function Playground({
  name,
  controls,
  preview,
  code,
  live = false,
}: {
  /** Names the preview for the snapshot gate (`data-demo="playground-<name>"`). */
  name: string;
  controls: Control[];
  preview: (values: Values) => ReactNode;
  code: (values: Values) => Jsx;
  /** Offers `data-zero-live` too, for components with an active part. */
  live?: boolean;
}) {
  const [values, setValues] = useState<Values>(() =>
    Object.fromEntries(
      controls.map((control) => [
        control.name,
        control.type === "flag" ? (control.initial ?? false) : control.initial,
      ]),
    ),
  );
  const [corner, setCorner] = useState<(typeof corners)[number]>("none");
  const [isLive, setLive] = useState(false);
  const set = (key: string, value: string | number | boolean) =>
    setValues((current) => ({ ...current, [key]: value }));

  const lines = [
    ...(corner !== "none" || isLive
      ? [
          comment(
            `on <html>: ${[
              corner !== "none" && `data-zero-radius="${corner}"`,
              isLive && "data-zero-live",
            ]
              .filter(Boolean)
              .join(" ")}`,
          ),
        ]
      : []),
    ...print(code(values)),
  ];
  const text = lines
    .map((line) => line.map((token) => token.text).join(""))
    .join("\n");

  return (
    <div className="grid min-w-0 rounded-zero-box border-(length:--zero-stroke-thin) border-zero-line bg-zero-void">
      <div
        data-demo={`playground-${name}`}
        data-zero-radius={corner === "none" ? undefined : corner}
        data-zero-live={isLive ? "" : undefined}
        className="flex min-h-48 flex-wrap items-center justify-center-safe gap-4 overflow-x-auto rounded-t-zero-box bg-zero-ground bg-(image:--zero-hatch) p-6 sm:p-10"
      >
        {preview(values)}
      </div>
      <div
        data-no-copy
        className="flex flex-wrap items-end gap-x-6 gap-y-4 border-zero-line border-y-(length:--zero-stroke-thin) p-4"
      >
        {controls.map((control) => (
          <Dial
            key={control.name}
            control={control}
            value={values[control.name]}
            onChange={(value) => set(control.name, value)}
          />
        ))}
        <Choice
          label="data-zero-radius"
          options={corners}
          value={corner}
          onChange={(next) => setCorner(next as (typeof corners)[number])}
        />
        {live && (
          <Flag label="data-zero-live" value={isLive} onChange={setLive} />
        )}
      </div>
      <figure className="grid min-w-0">
        <figcaption className="flex items-center justify-between gap-4 border-zero-line border-b-(length:--zero-stroke-thin) py-1 ps-4 pe-1">
          <span className="font-bold font-zero text-zero-text-3 text-zero-xs uppercase italic tracking-[0.08em]">
            tsx
          </span>
          <CopyButton text={text} />
        </figcaption>
        <pre
          // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region must be reachable from the keyboard
          tabIndex={0}
          className="overflow-auto p-4 font-mono text-[0.8125rem] leading-6 outline-none focus-visible:outline-solid focus-visible:outline-(length:--zero-stroke-thin) focus-visible:outline-zero-focus focus-visible:-outline-offset-2"
        >
          <code>
            {lines.map((line, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: a line is its place in the code
              <span key={index} className="block min-h-6">
                {line.map((token, at) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: a token is its place in the line
                  <span key={at} style={tokenStyles[token.kind]}>
                    {token.text}
                  </span>
                ))}
              </span>
            ))}
          </code>
        </pre>
      </figure>
    </div>
  );
}

function Dial({
  control,
  value,
  onChange,
}: {
  control: Control;
  value: string | number | boolean;
  onChange: (value: string | number | boolean) => void;
}) {
  switch (control.type) {
    case "enum":
      return (
        <Choice
          label={control.name}
          options={control.options}
          value={String(value)}
          onChange={onChange}
        />
      );
    case "flag":
      return (
        <Flag label={control.name} value={Boolean(value)} onChange={onChange} />
      );
    case "text":
      return (
        <TextDial
          label={control.name}
          value={String(value)}
          onChange={onChange}
        />
      );
    case "range":
      return (
        <div className="grid w-44 gap-1">
          <DialLabel>
            <span className="flex justify-between">
              {control.name}
              <span className="text-zero-text tabular-nums">{value}</span>
            </span>
          </DialLabel>
          <Slider
            min={control.min}
            max={control.max}
            step={control.step}
            value={Number(value)}
            onValueChange={(next) => onChange(next as number)}
            aria-label={control.name}
          />
        </div>
      );
  }
}

function DialLabel({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <span id={id} className="font-bold font-mono text-zero-text-3 text-zero-xs">
      {children}
    </span>
  );
}

function Choice({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div className="grid gap-1.5">
      <DialLabel id={id}>{label}</DialLabel>
      <ToggleGroup
        size="sm"
        variant="secondary"
        value={[value]}
        onValueChange={(next) => next[0] && onChange(next[0])}
        aria-labelledby={id}
      >
        {options.map((option) => (
          <ToggleGroupItem key={option} value={option}>
            {option}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

function Flag({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  const id = useId();
  return (
    <div className="grid gap-1.5">
      <DialLabel id={id}>{label}</DialLabel>
      <div className="flex h-(--height-zero-sm) items-center">
        <Switch
          checked={value}
          onCheckedChange={onChange}
          aria-labelledby={id}
        />
      </div>
    </div>
  );
}

function TextDial({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div className="grid w-44 gap-1.5">
      <DialLabel id={id}>{label}</DialLabel>
      <Input
        size="sm"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-labelledby={id}
      />
    </div>
  );
}

/* ── The code ─────────────────────────────────────────────────────────── */

type Kind = "tag" | "attr" | "string" | "number" | "punct" | "text" | "comment";
type Token = { kind: Kind; text: string };

/** highlight.ts's colours, by what a token is. */
const tokenStyles: Record<Kind, React.CSSProperties> = {
  tag: { color: "#def44a" },
  attr: { color: "#a6a6a6", fontStyle: "italic" },
  string: { color: "#f2e74b" },
  number: { color: "#ff6a4f" },
  punct: { color: "#a6a6a6" },
  text: { color: "#f5f5f0" },
  comment: { color: "#8c8c8c", fontStyle: "italic" },
};

const WIDTH = 64;

function comment(text: string): Token[] {
  return [{ kind: "comment", text: `// ${text}` }];
}

function attributes(props: Jsx["props"]): Token[][] {
  return Object.entries(props ?? {}).flatMap(([key, value]): Token[][] => {
    if (value === undefined || value === false) return [];
    if (value === true) return [[{ kind: "attr", text: key }]];
    if (typeof value === "object")
      return [
        [
          { kind: "attr", text: key },
          { kind: "punct", text: "={" },
          { kind: "number", text: value.expr },
          { kind: "punct", text: "}" },
        ],
      ];
    if (typeof value === "number")
      return [
        [
          { kind: "attr", text: key },
          { kind: "punct", text: "={" },
          { kind: "number", text: String(value) },
          { kind: "punct", text: "}" },
        ],
      ];
    return [
      [
        { kind: "attr", text: key },
        { kind: "punct", text: "=" },
        { kind: "string", text: JSON.stringify(value) },
      ],
    ];
  });
}

const width = (tokens: Token[]) =>
  tokens.reduce((sum, token) => sum + token.text.length, 0);

/** The element as lines of tokens, two spaces a level. */
function print(node: Jsx, depth = 0): Token[][] {
  const pad: Token[] = depth
    ? [{ kind: "text", text: "  ".repeat(depth) }]
    : [];
  const attrs = attributes(node.props);
  const children = node.children ?? [];
  const open = (close: string): Token[][] => {
    const inline: Token[] = [
      ...pad,
      { kind: "punct", text: "<" },
      { kind: "tag", text: node.tag },
      ...attrs.flatMap((attr) => [
        { kind: "text" as const, text: " " },
        ...attr,
      ]),
      { kind: "punct", text: close },
    ];
    if (width(inline) <= WIDTH || attrs.length === 0) return [inline];
    const inner: Token[] = [{ kind: "text", text: "  ".repeat(depth + 1) }];
    return [
      [...pad, { kind: "punct", text: "<" }, { kind: "tag", text: node.tag }],
      ...attrs.map((attr) => [...inner, ...attr]),
      [...pad, { kind: "punct", text: close.trim() }],
    ];
  };
  const closing: Token[] = [
    { kind: "punct", text: "</" },
    { kind: "tag", text: node.tag },
    { kind: "punct", text: ">" },
  ];

  if (children.length === 0) return open(" />");

  const head = open(">");
  const [only] = children;
  if (children.length === 1 && typeof only === "string" && head.length === 1) {
    const line = [
      ...head[0],
      { kind: "text" as const, text: only },
      ...closing,
    ];
    if (width(line) <= WIDTH) return [line];
  }
  const indent: Token[] = [{ kind: "text", text: "  ".repeat(depth + 1) }];
  return [
    ...head,
    ...children.flatMap((child) =>
      typeof child === "string"
        ? [[...indent, { kind: "text" as const, text: child }]]
        : print(child, depth + 1),
    ),
    [...pad, ...closing],
  ];
}
