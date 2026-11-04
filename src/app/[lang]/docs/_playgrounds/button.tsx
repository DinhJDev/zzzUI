"use client";

import { Button } from "@/components/zero/button";
import { Playground } from "../_components/playground";

const unless = <T,>(value: T, fallback: T) =>
  value === fallback ? undefined : value;

export default function ButtonPlayground() {
  return (
    <Playground
      name="button"
      controls={[
        {
          type: "enum",
          name: "variant",
          options: ["primary", "secondary", "danger", "ghost"],
          initial: "primary",
        },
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
        { type: "text", name: "children", initial: "Take the job" },
      ]}
      preview={(v) => (
        <Button
          variant={v.variant as "primary"}
          size={v.size as "md"}
          cut={v.cut as "end"}
          disabled={v.disabled as boolean}
        >
          {v.children as string}
        </Button>
      )}
      code={(v) => ({
        tag: "Button",
        props: {
          variant: unless(v.variant, "primary"),
          size: unless(v.size, "md"),
          cut: unless(v.cut, "end"),
          disabled: v.disabled,
        },
        children: [String(v.children)],
      })}
    />
  );
}
