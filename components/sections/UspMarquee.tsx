"use client";

import {
  AudioLines,
  BadgeVerified,
  Flame,
  Layers,
  Sliders,
  Truck,
  Wrench,
  Zap,
} from "kubai-icons-react/line";

const GUARANTEE_POINTS = [
  {
    id: "shipping",
    title: "Free Shipping",
    subtitle: "Within Mainland India*",
  },
  {
    id: "warranty",
    title: "Lifetime Warranty*",
    subtitle: "On 304 SS Exhaust Body",
  },
  {
    id: "sound",
    title: "Distinctive Sound",
    subtitle: "Unique Sound Note",
  },
  {
    id: "power",
    title: "5+ BHP Power Gain",
    subtitle: "In Full Systems*",
  },
  {
    id: "steel",
    title: "304 Stn. Steel",
    subtitle: "Rust Proof Exhaust Body",
  },
  {
    id: "tuning",
    title: "No Tuning or Mods",
    subtitle: "Even for Full System",
  },
  {
    id: "dbkiller",
    title: "Removable DB Killers",
    subtitle: "For All Exhausts",
  },
  {
    id: "repack",
    title: "Repackable Exhausts",
    subtitle: "Openable Exhaust Body*",
  },
] as const;

function PointGlyph({ id }: { id: string }) {
  const cls = "h-5 w-5 text-[#e5f200]";
  switch (id) {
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
    default:
      return <Wrench className={cls} trigger="none" />;
  }
}

export function UspMarquee() {
  return (
    <section
      id="guarantees"
      aria-label="SS Motocorp Engineering Guarantees"
      className="border-b border-white/[0.08] bg-[#000000] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
          {GUARANTEE_POINTS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#121214]">
                <PointGlyph id={item.id} />
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-wide text-[#e5f200]">
                {item.title}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#f4f4ef]/85">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
