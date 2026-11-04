"use client";

import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/zero/tabs";
import { Playground } from "../_components/playground";

const tabs = [
  ["today", "Today", "Three errands and a call at nine."],
  ["week", "This week", "The workshop reopens on Thursday."],
  ["later", "Later", "Nothing planned yet."],
] as const;

export default function TabsPlayground() {
  return (
    <Playground
      name="tabs"
      live
      controls={[
        {
          type: "enum",
          name: "size",
          options: ["sm", "md", "lg"],
          initial: "md",
        },
      ]}
      preview={(v) => (
        <Tabs
          defaultValue="today"
          size={v.size as "md"}
          className="w-full max-w-md"
        >
          <TabsList>
            {tabs.map(([value, label]) => (
              <TabsTab key={value} value={value}>
                {label}
              </TabsTab>
            ))}
          </TabsList>
          {tabs.map(([value, , text]) => (
            <TabsPanel
              key={value}
              value={value}
              className="font-medium text-zero-text-2"
            >
              {text}
            </TabsPanel>
          ))}
        </Tabs>
      )}
      code={(v) => ({
        tag: "Tabs",
        props: {
          defaultValue: "today",
          size: v.size === "md" ? undefined : String(v.size),
        },
        children: [
          {
            tag: "TabsList",
            children: tabs.map(([value, label]) => ({
              tag: "TabsTab",
              props: { value },
              children: [label],
            })),
          },
          ...tabs.map(([value, , text]) => ({
            tag: "TabsPanel",
            props: { value },
            children: [text],
          })),
        ],
      })}
    />
  );
}
