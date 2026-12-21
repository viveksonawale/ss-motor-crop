"use client";

import {
  AudioLines,
  BadgeVerified,
  Flame,
  Layers,
  Mail,
  Sliders,
  Truck,
  Wrench,
  Zap,
} from "kubai-icons-react/line";
import { Marquee } from "@/components/ui/marquee";

interface MarqueeCardItem {
  id: string;
  title: string;
  tag: string;
  icon:
    | "shipping"
    | "warranty"
    | "sound"
    | "power"
    | "steel"
    | "tuning"
    | "dbkiller"
    | "repack"
    | "mail";
  href?: string;
}

const ROW_ONE: MarqueeCardItem[] = [
  {
    id: "shipping",
    title: "Free Shipping",
    tag: "Within Mainland India*",
    icon: "shipping",
  },
  {
    id: "warranty",
    title: "Lifetime Warranty*",
    tag: "On 304 SS Exhaust Body",
    icon: "warranty",
  },
  {
    id: "sound",
    title: "Distinctive Sound",
    tag: "Unique Sound Note",
    icon: "sound",
  },
  {
    id: "power",
    title: "5+ BHP Power Gain",
    tag: "In Full Systems*",
    icon: "power",
  },
];

const ROW_TWO: MarqueeCardItem[] = [
  {
    id: "steel",
    title: "304 Stn. Steel",
    tag: "Rust Proof Exhaust Body",
    icon: "steel",
  },
  {
    id: "tuning",
    title: "No Tuning or Mods",
    tag: "Even for Full System",
    icon: "tuning",
  },
  {
    id: "dbkiller",
    title: "Removable DB Killers",
    tag: "For All Exhausts",
    icon: "dbkiller",
  },
  {
    id: "repack",
    title: "Repackable Exhausts",
    tag: "Openable Exhaust Body*",
    icon: "repack",
  },
  {
    id: "intl",
    title: "International Orders",
    tag: "info.ssmotocorp@gmail.com",
    icon: "mail",
    href: "mailto:info.ssmotocorp@gmail.com",
  },
];

function CardGlyph({ type }: { type: MarqueeCardItem["icon"] }) {
  const cls = "h-4 w-4 text-[#0a0a0b]";
  switch (type) {
    case "shipping":
      return <Truck className={cls} trigger="none" />;
    case "warranty":
      return <BadgeVerified className={cls} trigger="none" />;
    case "sound":
      return <AudioLines className={cls} trigger="none" />;
    case "power":
      return <Zap className={cls} trigger="none" />;
    case "steel":
      return <Layers className={cls} trigger="none" />;
    case "tuning":
      return <Flame className={cls} trigger="none" />;
    case "dbkiller":
      return <Sliders className={cls} trigger="none" />;
    case "mail":
      return <Mail className={cls} trigger="none" />;
    default:
      return <Wrench className={cls} trigger="none" />;
  }
}

function MarqueeCard({ item }: { item: MarqueeCardItem }) {
  const inner = (
    <div className="flex w-64 sm:w-72 items-center gap-3.5 rounded-2xl border border-white/[0.1] bg-[#121214]/85 px-4 py-3.5 backdrop-blur-md transition-colors hover:border-[#e5f200]/55">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f1ff4d] to-[#b5bf00]">
        <CardGlyph type={item.icon} />
      </div>
      <div className="min-w-0">
        <p className="truncate font-display text-sm font-bold uppercase tracking-wide text-[#f4f4ef]">
          {item.title}
        </p>
        <p className="truncate font-mono-tabular text-[11px] font-medium text-[#e5f200]/90">
          {item.tag}
        </p>
      </div>
    </div>
  );

  if (item.href) {
    return (
      <a href={item.href} className="block">
        {inner}
      </a>
    );
  }
  return inner;
}

export function AnnouncementBar() {
  return (
    <section
      aria-label="SS Motocorp Highlights"
      className="relative z-20 -mt-12 sm:-mt-14 flex w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-transparent via-[#0a0a0b]/95 to-[#0a0a0b] pb-12 pt-6 sm:pb-16"
    >
      {/* Upper row moves right to left */}
      <Marquee
        pauseOnHover
        repeat={4}
        className="[--duration:28s] [--gap:1rem]"
      >
        {ROW_ONE.map((item) => (
          <MarqueeCard key={item.id} item={item} />
        ))}
      </Marquee>

      {/* Lower row moves left to right */}
      <Marquee
        reverse
        pauseOnHover
        repeat={4}
        className="mt-2 [--duration:32s] [--gap:1rem]"
      >
        {ROW_TWO.map((item) => (
          <MarqueeCard key={item.id} item={item} />
        ))}
      </Marquee>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-[#0a0a0b] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-1/5 bg-gradient-to-l from-[#0a0a0b] to-transparent"
      />
    </section>
  );
}
