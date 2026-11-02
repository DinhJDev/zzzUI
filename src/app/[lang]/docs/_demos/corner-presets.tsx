"use client";

import { useState } from "react";
import { Badge } from "@/components/zero/badge";
import { Button } from "@/components/zero/button";
import { Input } from "@/components/zero/input";
import { Progress } from "@/components/zero/progress";
import { Switch } from "@/components/zero/switch";
import { Tabs, TabsList, TabsTab } from "@/components/zero/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/zero/toggle-group";

const corners = ["none", "sm", "md", "lg", "full"] as const;

export default function CornerPresets() {
  const [corner, setCorner] = useState<(typeof corners)[number]>("none");
  return (
    <div className="grid w-full max-w-md gap-4">
      <ToggleGroup
        size="sm"
        variant="secondary"
        value={[corner]}
        onValueChange={(next) =>
          next[0] && setCorner(next[0] as (typeof corners)[number])
        }
        aria-label="Corners of the preview"
      >
        {corners.map((name) => (
          <ToggleGroupItem key={name} value={name}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {/* the preset on this box rounds only what is inside it; on <html> it rounds the page */}
      <div
        data-zero-radius={corner}
        className="grid gap-5 rounded-zero-box border-(length:--zero-stroke) border-zero-ink bg-zero-surface p-5"
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button>Take the job</Button>
          <Button variant="secondary">Later</Button>
          <Badge>Rush</Badge>
          <Switch defaultChecked aria-label="Night routes" />
        </div>
        <Input placeholder="Search the board" aria-label="Search the board" />
        <Tabs defaultValue="open" size="sm">
          <TabsList>
            <TabsTab value="open">Open</TabsTab>
            <TabsTab value="taken">Taken</TabsTab>
            <TabsTab value="done">Done</TabsTab>
          </TabsList>
        </Tabs>
        <Progress value={62} aria-label="Route done" />
      </div>
    </div>
  );
}
