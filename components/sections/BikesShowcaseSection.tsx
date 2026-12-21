"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "kubai-icons-react/line";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useToast } from "@/components/ui/ToastProvider";

const BIKE_BUILDS = [
  {
    id: "gt650",
    name: "Continental GT 650",
    tag: "Parallel Twin 650",
    exhaustFit: "Titan 2x2 & Fat Cans Compatible",
    image: "/images/generated/bike-gt650-cutout.png",
  },
  {
    id: "bullet",
    name: "Royal Enfield Bullet",
    tag: "Classic Thumper",
    exhaustFit: "304 Stainless Performance Line",
    image: "/images/generated/bike-bullet-cutout.png",
  },
  {
    id: "superbike",
    name: "Track Superbike",
    tag: "High Flow Sport",
    exhaustFit: "Titanium & Carbon Canister Fitment",
    image: "/images/generated/bike-superbike-cutout.png",
  },
] as const;

export function BikesShowcaseSection() {
  const [activeId, setActiveId] = useState<string>("gt650");
  const { showToast } = useToast();

  return (
    <section
      id="machines"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#0a0a0b] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 opacity-35">
        <Image
          src="/images/generated/volt-volcanic-land.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0b] via-[#0a0a0b]/45 to-[#0a0a0b]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="01"
            eyebrow="Featured Machines"
            title="Built For Iconic Builds"
            subtitle="Three signature motorcycle silhouettes fitted with SS Motocorp performance exhaust architecture."
          />

          <button
            type="button"
            onClick={() =>
              showToast("Explore custom bike fitments with Webnoia & SS Motocorp.")
            }
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-[#121214]/85 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#f4f4ef] transition-colors hover:border-[#e5f200] hover:text-[#e5f200] cursor-pointer"
          >
            <span>Request Custom Build</span>
            <ArrowUpRight className="h-4 w-4" trigger="none" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {BIKE_BUILDS.map((bike) => {
            const active = bike.id === activeId;
            return (
              <div
                key={bike.id}
                onMouseEnter={() => setActiveId(bike.id)}
                className={cn(
                  "group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300",
                  active
                    ? "border-[#e5f200]/75 bg-[#121214]/90"
                    : "border-white/[0.09] bg-[#121214]/70 hover:border-white/25"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#e5f200]">
                    {bike.tag}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e5f200]/70" />
                </div>

                <div className="relative my-6 aspect-[3/2] w-full">
                  <Image
                    src={bike.image}
                    alt={bike.name}
                    fill
                    sizes="(max-width: 768px) 92vw, 420px"
                    className="object-contain drop-shadow-[0_20px_28px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex items-end justify-between border-t border-white/[0.08] pt-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#f4f4ef]">
                      {bike.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#a3a3a8]">
                      {bike.exhaustFit}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(`${bike.name} exhaust inquiry via Webnoia.`)
                    }
                    aria-label={`Inquire about ${bike.name}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#f4f4ef] transition-colors hover:border-[#e5f200] hover:bg-[#e5f200] hover:text-[#0a0a0b] cursor-pointer"
                  >
                    <ArrowUpRight className="h-4 w-4" trigger="none" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
