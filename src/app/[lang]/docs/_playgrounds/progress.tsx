"use client";

import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/zero/progress";
import { Playground } from "../_components/playground";

export default function ProgressPlayground() {
  return (
    <Playground
      name="progress"
      controls={[
        {
          type: "range",
          name: "value",
          min: 0,
          max: 100,
          step: 5,
          initial: 60,
        },
        {
          type: "range",
          name: "segments",
          min: 0,
          max: 20,
          step: 1,
          initial: 0,
        },
        { type: "flag", name: "indeterminate" },
      ]}
      preview={(v) => (
        <Progress
          className="max-w-md"
          value={v.indeterminate ? null : (v.value as number)}
          segments={(v.segments as number) || undefined}
        >
          <ProgressLabel>Uploading the route</ProgressLabel>
          <ProgressValue />
        </Progress>
      )}
      code={(v) => ({
        tag: "Progress",
        props: {
          value: v.indeterminate ? { expr: "null" } : (v.value as number),
          segments: (v.segments as number) || undefined,
        },
        children: [
          { tag: "ProgressLabel", children: ["Uploading the route"] },
          { tag: "ProgressValue" },
        ],
      })}
    />
  );
}
