"use client";

import {
  AudioLines,
  BadgeVerified,
  Flame,
  Layers,
  Sliders,
  Wrench,
} from "kubai-icons-react/line";
import { SIX_STANDOUT_THINGS } from "@/data/usps";
import { SectionHeading } from "@/components/ui/SectionHeading";

function CardIcon({ id }: { id: string }) {
  const cls = "h-6 w-6";
  switch (id) {
    case "material":
      return <Layers className={cls} trigger="none" />;
    case "warranty":
      return <BadgeVerified className={cls} trigger="none" />;
    case "db-killer":
      return <Sliders className={cls} trigger="none" />;
    case "repackable":
      return <Wrench className={cls} trigger="none" />;
    case "no-tuning":
      return <Flame className={cls} trigger="none" />;
    default:
      return <AudioLines className={cls} trigger="none" />;
  }
}

export function SixThingsSection() {
  return (
    <section
      id="six-things"
      className="border-b border-white/[0.08] bg-[#121214] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <SectionHeading
          index="02"
          eyebrow="Engineering Standards"
          title="Six Things That Stand Apart"
          subtitle="No filler marketing claims. Every bullet reflects real construction and ownership guarantees published by SS Motocorp."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SIX_STANDOUT_THINGS.map((item) => (
            <article
              key={item.id}
              className="group relative overflow-hidden rounded-[6px] border border-white/[0.09] bg-[#0a0a0b] p-6 sm:p-8 transition-colors duration-200 hover:border-[#e5f200]"
            >
              {/* Ghost Numeral Watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-4 font-display text-8xl font-black leading-none text-white/[0.04] transition-colors group-hover:text-[#e5f200]/[0.08]"
              >
                {item.num}
              </span>

              <div className="relative z-10 flex items-center justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-white/12 bg-[#121214] text-[#e5f200]">
                  <CardIcon id={item.id} />
                </div>
                <span className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[#a3a3a8]">
                  {item.metric}
                </span>
              </div>

              <h3 className="relative z-10 mt-6 font-display text-2xl sm:text-3xl font-bold uppercase leading-[0.95] text-[#f4f4ef]">
                {item.title}
              </h3>
              <p className="relative z-10 mt-3 text-sm leading-relaxed text-[#a3a3a8]">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
