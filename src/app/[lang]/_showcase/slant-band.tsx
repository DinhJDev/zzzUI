"use client";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { Badge } from "@/components/zero/badge";
import { Button } from "@/components/zero/button";
import { Gauge, GaugeLabel, GaugeValue } from "@/components/zero/gauge";
import { SearchIcon } from "@/components/zero/icons";
import { Input } from "@/components/zero/input";
import { Slider } from "@/components/zero/slider";
import { Switch } from "@/components/zero/switch";
import { Tabs, TabsList, TabsTab } from "@/components/zero/tabs";
import { usePick } from "@/lib/i18n/client";

/*
 * One slider on --zero-slant, for the whole page: it sets the angle on the page's root
 * ([data-slant-root]), so the loadout above, the codex below and the parts beside it all re-cut
 * together. The parts are set in rows that lean on the same angle, each row moved along by the
 * cut of the rows under it, so the cluster's edge is the slant too.
 */

const DEFAULT = 14;
const ROW = "4rem";

export function SlantBand({ rules }: { rules: ReactNode }) {
  const [slant, setSlant] = useState(DEFAULT);
  const band = useRef<HTMLDivElement>(null);
  const { pick } = usePick();

  useEffect(() => {
    const root = band.current?.closest<HTMLElement>("[data-slant-root]");
    if (!root) return;
    if (slant === DEFAULT) root.style.removeProperty("--zero-slant");
    else root.style.setProperty("--zero-slant", `${slant}deg`);
    return () => {
      root.style.removeProperty("--zero-slant");
    };
  }, [slant]);

  const rows = [
    <div key="buttons" className="flex flex-wrap items-center gap-3">
      <Button size="lg">Deploy</Button>
      <Button size="lg" variant="secondary" cut="both">
        Loadout
      </Button>
      <Badge>Rush</Badge>
      <Badge variant="secondary">Harbor</Badge>
    </div>,
    <Tabs key="tabs" defaultValue="night">
      <TabsList aria-label={pick({ en: "Shift", zh: "班次" })}>
        <TabsTab value="day">Day</TabsTab>
        <TabsTab value="night">Night</TabsTab>
        <TabsTab value="ranked">Ranked</TabsTab>
      </TabsList>
    </Tabs>,
    <Input
      key="input"
      placeholder="Even the wells"
      aria-label={pick({ en: "Example field", zh: "示例输入框" })}
      start={<SearchIcon />}
      className="w-80 max-w-full"
    />,
    <div key="gauge" className="flex w-96 max-w-full items-center gap-5">
      <Gauge value={68} segments={5} tone="rare" className="min-w-0 flex-1">
        <GaugeLabel>Shield</GaugeLabel>
        <GaugeValue />
      </Gauge>
      <Switch
        defaultChecked
        aria-label={pick({ en: "Example switch", zh: "示例开关" })}
      />
    </div>,
  ];

  return (
    <div ref={band} className="grid gap-14">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="grid gap-6">
          <p
            aria-hidden
            className="tilt origin-left font-black font-zero text-[clamp(5rem,13vw,10rem)] text-zero-accent italic leading-[0.85] tabular-nums"
          >
            {slant}°
          </p>
          <h2 className="break-keep font-black font-zero text-zero-2xl italic">
            {pick({ en: "One angle, everywhere", zh: "一个角度，贯穿全局" })}
          </h2>
          <p className="max-w-lg font-medium text-zero-md text-zero-text-2 leading-relaxed">
            {pick({
              en: "Every slanted cut comes from a single token, set to sit with the italic. Drag it: every slab on this page re-cuts, the menu at the top included, and the outlines stay even.",
              zh: "所有斜切都出自同一个设计 token，角度与斜体字的倾角一致。拖动滑杆，本页所有斜切块的切角都会随之改变，顶部导航栏也不例外；描边始终粗细均匀。",
            })}
          </p>
          <div className="flex max-w-lg items-center gap-4">
            <Slider
              min={0}
              max={30}
              value={slant}
              onValueChange={(value) => setSlant(value as number)}
              aria-label={pick({
                en: "Slant of the whole page, in degrees",
                zh: "本页斜切角度（度）",
              })}
              className="flex-1"
            />
            <Button
              variant="ghost"
              size="sm"
              cut="both"
              disabled={slant === DEFAULT}
              onClick={() => setSlant(DEFAULT)}
            >
              {pick({ en: `Back to ${DEFAULT}°`, zh: `恢复 ${DEFAULT}°` })}
            </Button>
          </div>
        </div>

        <div className="grid min-w-0 justify-items-start gap-5 py-2">
          {rows.map((row, index) => (
            <div
              key={row.key}
              style={
                {
                  "--lean": `calc(${rows.length - 1 - index} * ${ROW} * tan(var(--zero-slant)))`,
                } as CSSProperties
              }
              className="flex min-h-(--height-zero-lg) w-full items-center transition-[margin] duration-(--zero-dur-fast) ease-(--zero-ease-out) sm:ms-(--lean) sm:w-auto"
            >
              {row}
            </div>
          ))}
        </div>
      </div>
      {rules}
    </div>
  );
}
