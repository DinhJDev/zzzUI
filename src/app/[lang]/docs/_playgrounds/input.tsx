"use client";

import { Input } from "@/components/zero/input";
import { Playground } from "../_components/playground";

const unless = <T,>(value: T, fallback: T) =>
  value === fallback ? undefined : value;

export default function InputPlayground() {
  return (
    <Playground
      name="input"
      controls={[
        {
          type: "enum",
          name: "size",
          options: ["sm", "md", "lg"],
          initial: "md",
        },
        {
          type: "enum",
          name: "cut",
          options: ["end", "start", "both", "none"],
          initial: "end",
        },
        { type: "flag", name: "disabled" },
        { type: "flag", name: "aria-invalid" },
        { type: "text", name: "placeholder", initial: "Call sign" },
      ]}
      preview={(v) => (
        <Input
          className="max-w-xs"
          size={v.size as "md"}
          cut={v.cut as "end"}
          disabled={v.disabled as boolean}
          aria-invalid={(v["aria-invalid"] as boolean) || undefined}
          placeholder={v.placeholder as string}
          aria-label="Call sign"
        />
      )}
      code={(v) => ({
        tag: "Input",
        props: {
          size: unless(v.size, "md"),
          cut: unless(v.cut, "end"),
          disabled: v.disabled,
          "aria-invalid": v["aria-invalid"],
          placeholder: String(v.placeholder),
          "aria-label": "Call sign",
        },
      })}
    />
  );
}
