"use client";

import { Badge } from "@/components/zero/badge";
import { Playground } from "../_components/playground";

const unless = <T,>(value: T, fallback: T) =>
  value === fallback ? undefined : value;

export default function BadgePlayground() {
  return (
    <Playground
      name="badge"
      controls={[
        {
          type: "enum",
          name: "variant",
          options: ["default", "secondary", "outline", "danger"],
          initial: "default",
        },
        {
          type: "enum",
          name: "rarity",
          options: ["none", "common", "uncommon", "rare", "epic", "legendary"],
          initial: "none",
        },
        { type: "text", name: "children", initial: "New" },
      ]}
      preview={(v) => (
        <Badge
          variant={v.variant as "default"}
          rarity={v.rarity === "none" ? undefined : (v.rarity as "rare")}
        >
          {v.children as string}
        </Badge>
      )}
      code={(v) => ({
        tag: "Badge",
        props: {
          variant: unless(v.variant, "default"),
          rarity: unless(v.rarity, "none"),
        },
        children: [String(v.children)],
      })}
    />
  );
}
