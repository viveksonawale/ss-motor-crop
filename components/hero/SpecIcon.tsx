"use client";

import {
  AudioLines,
  BadgeVerified,
  Flame,
  Layers,
  Sliders,
  Wrench,
} from "kubai-icons-react/line";
import type { ExhaustSpecTile } from "@/data/products";

export function SpecIcon({
  iconKey,
  className = "h-5 w-5",
}: {
  iconKey: ExhaustSpecTile["iconKey"];
  className?: string;
}) {
  switch (iconKey) {
    case "material":
      return <Layers className={className} trigger="none" />;
    case "dbkiller":
      return <Sliders className={className} trigger="none" />;
    case "sound":
      return <AudioLines className={className} trigger="none" />;
    case "tuning":
      return <Flame className={className} trigger="none" />;
    case "repack":
      return <Wrench className={className} trigger="none" />;
    case "warranty":
      return <BadgeVerified className={className} trigger="none" />;
  }
}
