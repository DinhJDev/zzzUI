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
import { HoldButton } from "@/components/zero/hold-button";
import { SearchIcon } from "@/components/zero/icons";
import { Input } from "@/components/zero/input";
import { Kbd } from "@/components/zero/kbd";
import { Progress, ProgressLabel } from "@/components/zero/progress";
import { Slider } from "@/components/zero/slider";
import { Switch } from "@/components/zero/switch";
import { Tabs, TabsList, TabsTab } from "@/components/zero/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/zero/toggle-group";
import { usePick } from "@/lib/i18n/client";

/*
 * The first screen of the "one angle" landing: the mechanism is the hero. A slider across the
 * page sets --zero-slant on [data-slant-root], and the wall under it, rows of working parts set
 * so the wall's own edge leans on the angle, re-cuts as it moves, the scenes below with it.
 */

const DEFAULT = 14;
const ROW = "4rem";

export function SlantHero({ lead }: { lead: ReactNode }) {
  const [slant, setSlant] = useState(DEFAULT);
  const hero = useRef<HTMLDivElement>(null);
  const { pick } = usePick();

  useEffect(() => {
    const root = hero.current?.closest<HTMLElement>("[data-slant-root]");
    if (!root) return;
    if (slant === DEFAULT) root.style.removeProperty("--zero-slant");
    else root.style.setProperty("--zero-slant", `${slant}deg`);
    return () => {
      root.style.removeProperty("--zero-slant");
    };
  }, [slant]);

  const rows = [
    <div key="a" className="flex flex-wrap items-center gap-3">
      <Button size="lg">Deploy</Button>
      <Button size="lg" variant="secondary" cut="both">
        Loadout
      </Button>
      <Tabs defaultValue="night">
        <TabsList aria-label="Shift">
          <TabsTab value="day">Day</TabsTab>
          <TabsTab value="night">Night</TabsTab>
          <TabsTab value="ranked">Ranked</TabsTab>
        </TabsList>
      </Tabs>
    </div>,
    <div key="b" className="flex flex-wrap items-center gap-3">
      <Input
        placeholder="Even the wells"
        aria-label="Example field"
        start={<SearchIcon />}
        className="w-72 max-w-full"
      />
      <ToggleGroup defaultValue={["M"]} variant="secondary" aria-label="Size">
        {["S", "M", "L", "XL"].map((size) => (
          <ToggleGroupItem key={size} value={size}>
            {size}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <Switch defaultChecked aria-label="Example switch" />
    </div>,
    <div key="c" className="flex flex-wrap items-center gap-6">
      <Gauge value={68} segments={5} tone="rare" className="w-64">
        <GaugeLabel>Shield</GaugeLabel>
        <GaugeValue />
      </Gauge>
      <Progress value={40} className="w-64">
        <ProgressLabel>Uploading the route</ProgressLabel>
      </Progress>
    </div>,
    <div key="d" className="flex flex-wrap items-center gap-2">
      <Badge rarity="common">Common</Badge>
      <Badge rarity="uncommon">Uncommon</Badge>
      <Badge rarity="rare">Rare</Badge>
      <Badge rarity="epic">Epic</Badge>
      <Badge rarity="legendary">Legendary</Badge>
      <Badge variant="danger">Late</Badge>
    </div>,
    <div key="e" className="flex flex-wrap items-center gap-3">
      <Button variant="ghost">Back</Button>
      <Button variant="secondary">Map</Button>
      <HoldButton variant="danger" onConfirm={() => undefined}>
        Hold to scrap
      </HoldButton>
      <span className="flex items-center gap-1.5 font-medium text-zero-text-3 text-zero-xs">
        <Kbd>Esc</Kbd> Resume
      </span>
    </div>,
  ];

  return (
    <div ref={hero} className="grid gap-12">
      <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
        {lead}
        <p
          aria-hidden
          className="tilt origin-right font-black font-zero text-[clamp(5rem,14vw,12rem)] text-zero-accent italic leading-[0.8] tabular-nums max-lg:origin-left"
        >
          {slant}°
        </p>
      </div>
      <div className="flex items-center gap-4">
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
      <div className="grid min-w-0 justify-items-start gap-5 border-zero-line border-t-(length:--zero-stroke-thin) pt-10">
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
  );
}
