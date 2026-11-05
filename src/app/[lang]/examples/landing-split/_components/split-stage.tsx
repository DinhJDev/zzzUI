"use client";

import type { ReactNode } from "react";
import { Hud } from "@/components/blocks/hud";
import { Leaderboard } from "@/components/blocks/leaderboard";
import { Loadout } from "@/components/blocks/loadout";
import { SettingsMenu } from "@/components/blocks/settings-menu";
import { TitleScreen } from "@/components/blocks/title-screen";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/zero/tabs";
import { usePick } from "@/lib/i18n/client";

/*
 * The "code and screen" landing's first screen: tabs across the top pick a block, and each panel
 * sets the block's source (highlighted on the server, passed in) beside the block running. Every
 * panel stays mounted in one grid cell so the stage keeps the tallest height and never jumps.
 */

const screens: Record<string, ReactNode> = {
  "title-screen": <TitleScreen />,
  hud: <Hud />,
  loadout: <Loadout />,
  leaderboard: <Leaderboard />,
  "settings-menu": <SettingsMenu />,
};

export function SplitStage({
  sources,
}: {
  sources: { slug: string; name: string; code: ReactNode }[];
}) {
  const { pick } = usePick();
  return (
    <Tabs defaultValue={sources[0].slug} size="lg" className="gap-8">
      <div className="-mx-4 overflow-x-auto px-4 pb-1">
        <TabsList aria-label={pick({ en: "Blocks", zh: "代码块" })}>
          {sources.map((source) => (
            <TabsTab key={source.slug} value={source.slug}>
              {source.name}
            </TabsTab>
          ))}
        </TabsList>
      </div>
      <div className="grid min-w-0">
        {sources.map((source) => (
          <TabsPanel
            key={source.slug}
            value={source.slug}
            keepMounted
            className="grid min-w-0 items-start gap-6 [grid-area:1/1] [&[hidden]]:invisible [&[hidden]]:grid! lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
          >
            <div className="min-w-0 [&_pre]:max-h-[38rem] max-lg:order-last">
              {source.code}
            </div>
            <div className="grid min-w-0 justify-items-center">
              {screens[source.slug]}
            </div>
          </TabsPanel>
        ))}
      </div>
    </Tabs>
  );
}
