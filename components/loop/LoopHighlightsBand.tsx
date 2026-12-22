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
import { NumberTicker } from "@/components/ui/number-ticker";
import { BlurFade } from "@/components/ui/blur-fade";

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

const PROOF_STATS = [
  {
    id: "bhp",
    prefix: "+",
    value: 5.5,
    decimals: 1,
    suffix: " BHP",
    label: "Peak Bolt On Gain*",
  },
  {
    id: "weight",
    value: 14.7,
    decimals: 1,
    suffix: " kg",
    label: "Up To Weight Saved*",
  },
  {
    id: "steel",
    value: 304,
    decimals: 0,
    suffix: " SS",
    label: "Rust Proof Exhaust Body",
  },
  {
    id: "warranty",
    staticText: "Lifetime",
    label: "304 SS Body Warranty*",
  },
] as const;

const ROW_ONE: MarqueeCardItem[] = [
  { id: "shipping", title: "Free Shipping", tag: "Within Mainland India*", icon: "shipping" },
  { id: "warranty", title: "Lifetime Warranty*", tag: "On 304 SS Exhaust Body", icon: "warranty" },
  { id: "sound", title: "Distinctive Sound", tag: "Unique Sound Note", icon: "sound" },
  { id: "power", title: "5+ BHP Power Gain", tag: "In Full Systems*", icon: "power" },
];

const ROW_TWO: MarqueeCardItem[] = [
  { id: "steel", title: "304 Stn. Steel", tag: "Rust Proof Exhaust Body", icon: "steel" },
  { id: "tuning", title: "No Tuning or Mods", tag: "Even for Full System", icon: "tuning" },
  { id: "dbkiller", title: "Removable DB Killers", tag: "For All Exhausts", icon: "dbkiller" },
  { id: "repack", title: "Repackable Exhausts", tag: "Openable Exhaust Body*", icon: "repack" },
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
    <div className="flex w-56 sm:w-72 items-center gap-3 sm:gap-3.5 rounded-2xl bg-[#121214]/92 px-3.5 py-3 sm:px-4 sm:py-3.5 shadow-[0_12px_32px_rgba(6,6,9,0.52)] ring-1 ring-white/[0.06] backdrop-blur-md transition-all duration-300 hover:ring-[#e5f200]/50">
      <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f1ff4d] via-[#e5f200] to-[#b5bf00]">
        <CardGlyph type={item.icon} />
      </div>
      <div className="min-w-0">
        <p className="truncate font-display text-[13px] sm:text-sm font-bold uppercase tracking-wide text-[#f4f4ef]">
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
      <a href={item.href} className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-[#e5f200]">
        {inner}
      </a>
    );
  }
  return inner;
}

export function LoopHighlightsBand() {
  return (
    <section
      aria-label="SS Motocorp Performance Proof and Highlights"
      className="relative z-20 -mt-12 sm:-mt-16 w-full max-w-full overflow-hidden pb-12 pt-6 sm:pb-16 sm:pt-8"
      style={{
        background:
          "linear-gradient(to bottom, rgba(10,10,11,0) 0%, rgba(10,10,11,0.82) 22%, rgba(10,10,11,0.98) 54%, rgba(14,14,17,1) 100%)",
      }}
    >
      {/* Numeric Proof Strip powered by Magic UI NumberTicker */}
      <div className="mx-auto mb-8 sm:mb-10 max-w-[1440px] px-4 sm:px-10 lg:px-16">
        <BlurFade inView delay={0.04} duration={0.45} direction="up">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {PROOF_STATS.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col justify-between rounded-2xl bg-[#121214]/88 px-4 py-4 sm:px-6 sm:py-5 shadow-[0_14px_38px_rgba(6,6,9,0.5)] ring-1 ring-white/[0.06] backdrop-blur-md"
              >
                <div className="font-mono-tabular text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold leading-none tracking-[-0.02em] text-[#e5f200]">
                  {"staticText" in stat ? (
                    <span>{stat.staticText}</span>
                  ) : (
                    <>
                      {"prefix" in stat && <span>{stat.prefix}</span>}
                      <NumberTicker
                        value={stat.value}
                        decimalPlaces={stat.decimals}
                        className="font-mono-tabular text-[#e5f200]"
                      />
                      <span>{stat.suffix}</span>
                    </>
                  )}
                </div>
                <p className="mt-2 text-[11px] sm:text-xs font-medium uppercase tracking-[0.08em] text-[#a3a3a8]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </BlurFade>
      </div>

      {/* Opposite-direction dual Magic UI Marquee */}
      <div className="relative w-full overflow-hidden">
        <Marquee pauseOnHover repeat={4} className="[--duration:28s] [--gap:1rem]">
          {ROW_ONE.map((item) => (
            <MarqueeCard key={item.id} item={item} />
          ))}
        </Marquee>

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
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-1/5"
          style={{
            background:
              "linear-gradient(to right, rgba(10,10,11,1) 0%, rgba(10,10,11,0.82) 30%, rgba(10,10,11,0.34) 65%, rgba(10,10,11,0) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-1/5"
          style={{
            background:
              "linear-gradient(to left, rgba(10,10,11,1) 0%, rgba(10,10,11,0.82) 30%, rgba(10,10,11,0.34) 65%, rgba(10,10,11,0) 100%)",
          }}
        />
      </div>
    </section>
  );
}
