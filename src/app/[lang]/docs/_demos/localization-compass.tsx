"use client";

import { useState } from "react";
import { Compass, type CompassLabels } from "@/components/zero/compass";
import { Slider } from "@/components/zero/slider";

const zh: CompassLabels = {
  points: ["北", "东北", "东", "东南", "南", "西南", "西", "西北"],
  directions: ["北", "东北", "东", "东南", "南", "西南", "西", "西北"],
  facing: (direction, degrees) => `面向${direction}，${degrees} 度。`,
  ahead: "正前方",
  turn: (degrees, side) => `偏${side === "left" ? "左" : "右"} ${degrees} 度`,
  marker: (label, where) => `${label}：${where}。`,
};

const markers = [
  { bearing: 80, label: "投递点" },
  { bearing: 350, label: "北门", tone: "legendary" as const },
];

export default function LocalizationCompass() {
  const [heading, setHeading] = useState(30);
  return (
    <div lang="zh-CN" className="grid w-full max-w-xl gap-6">
      <Compass heading={heading} markers={markers} labels={zh} />
      <Slider
        value={heading}
        onValueChange={(value) => setHeading(value as number)}
        min={0}
        max={359}
        aria-label="朝向"
      />
    </div>
  );
}
