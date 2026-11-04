"use client";

import { EyeIcon } from "@/components/zero/icons";
import { Toggle } from "@/components/zero/toggle";
import { Playground } from "../_components/playground";

const unless = <T,>(value: T, fallback: T) =>
  value === fallback ? undefined : value;

export default function TogglePlayground() {
  return (
    <Playground
      name="toggle"
      live
      controls={[
        {
          type: "enum",
          name: "variant",
          options: ["ghost", "secondary"],
          initial: "ghost",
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
        { type: "flag", name: "defaultPressed", initial: true },
        { type: "flag", name: "disabled" },
      ]}
      preview={(v) => (
        <Toggle
          // a new key when defaultPressed changes, so the preview starts from it
          key={String(v.defaultPressed)}
          variant={v.variant as "ghost"}
          size={v.size as "md"}
          cut={v.cut as "end"}
          defaultPressed={v.defaultPressed as boolean}
          disabled={v.disabled as boolean}
        >
          <EyeIcon />
          Show taken
        </Toggle>
      )}
      code={(v) => ({
        tag: "Toggle",
        props: {
          variant: unless(v.variant, "ghost"),
          size: unless(v.size, "md"),
          cut: unless(v.cut, "end"),
          defaultPressed: v.defaultPressed,
          disabled: v.disabled,
        },
        children: [{ tag: "EyeIcon" }, "Show taken"],
      })}
    />
  );
}
