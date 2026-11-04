"use client";

import { useState } from "react";
import { Button } from "@/components/zero/button";
import { Counter } from "@/components/zero/counter";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/zero/tabs";

export default function MotionMoves() {
  const [paid, setPaid] = useState(860);
  return (
    <div className="grid w-full max-w-md justify-items-start gap-6">
      {/* slide: the accent slab springs to the tab you pick */}
      <Tabs defaultValue="night" className="w-full">
        <TabsList>
          <TabsTab value="day">Day</TabsTab>
          <TabsTab value="night">Night</TabsTab>
          <TabsTab value="dawn">Dawn run</TabsTab>
        </TabsList>
        <TabsPanel value="day" className="font-medium text-zero-text-2">
          Four drops in the market district.
        </TabsPanel>
        <TabsPanel value="night" className="font-medium text-zero-text-2">
          Two crates to the rail yards, one call at the north gate.
        </TabsPanel>
        <TabsPanel value="dawn" className="font-medium text-zero-text-2">
          The bakery run, back before the bridge opens.
        </TabsPanel>
      </Tabs>
      {/* roll and float: the number rolls to its new value and throws off the change */}
      <p className="flex items-baseline gap-2">
        <Counter value={paid} delta className="text-zero-2xl" />
        <span className="font-black font-zero text-zero-accent text-zero-md italic">
          cr
        </span>
      </p>
      {/* press and release: down in 70 ms, back past its rest in 240 ms; the sheen on hover */}
      <Button onClick={() => setPaid((n) => n + 140)}>Log a delivery</Button>
    </div>
  );
}
