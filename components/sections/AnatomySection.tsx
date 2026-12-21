"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ANATOMY_STEPS = [
  {
    id: "body",
    num: "01",
    title: "304 Stainless & Titanium Core",
    detail:
      "Every steel silencer body is built from rust proof 304 grade stainless steel backed by a lifetime warranty* against through rust, while the Titan Series steps up to full titanium.",
    pin: { left: "58%", top: "54%" },
  },
  {
    id: "dbkiller",
    num: "02",
    title: "Removable DB Killer Baffle",
    detail:
      "Every SS Motocorp exhaust includes a removable DB killer so you can dial between a deep street legal rumble and an unrestricted track bark.",
    pin: { left: "83%", top: "48%" },
  },
  {
    id: "repack",
    num: "03",
    title: "Openable & Repackable Canister*",
    detail:
      "Serviceable end cap hardware lets you open the exhaust body and refresh acoustic wool over years of riding instead of throwing away a sealed can.",
    pin: { left: "73%", top: "56%" },
  },
  {
    id: "welds",
    num: "04",
    title: "Pie Cut TIG Welds & Heat Tint",
    detail:
      "Mandrel bent 2x2 routing and precision TIG weld seams pair clean bolt on fitment with zero mandatory ECU tuning or engine modifications.",
    pin: { left: "26%", top: "42%" },
  },
];

export function AnatomySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-step-idx"));
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="anatomy"
      className="border-b border-white/[0.08] bg-[#0a0a0b] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <SectionHeading
          index="01"
          eyebrow="Signature Teardown"
          title="Anatomy of a Full System"
          subtitle="Built to outlast the motorcycle. Inspect the four mechanical details inside every SS Motocorp exhaust."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Stage (60%) */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative overflow-hidden rounded-[6px] border border-white/[0.09] bg-[#121214] p-6 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(91,75,255,0.12),transparent_65%)]"
              />
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/generated/titan-2x2-cutout.png"
                  alt="Titan Series Full Titanium 2x2 Exhaust anatomy"
                  fill
                  sizes="(max-width: 1024px) 95vw, 760px"
                  className="object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.85)]"
                />

                {/* Interactive Hotspot Pins */}
                {ANATOMY_STEPS.map((step, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Inspect ${step.title}`}
                      style={{ left: step.pin.left, top: step.pin.top }}
                      className={cn(
                        "absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border font-mono-tabular text-xs font-bold transition-all duration-300 cursor-pointer",
                        active
                          ? "scale-115 border-[#e5f200] bg-[#e5f200] text-[#0a0a0b] shadow-[0_0_24px_rgba(229,242,0,0.65)]"
                          : "border-white/30 bg-[#0a0a0b]/85 text-[#f4f4ef] hover:border-[#e5f200]"
                      )}
                    >
                      {step.num}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs">
                <span className="font-mono-tabular uppercase tracking-[0.14em] text-[#e5f200]">
                  Active Layer {ANATOMY_STEPS[activeIdx].num}
                </span>
                <span className="text-[#a3a3a8]">
                  {ANATOMY_STEPS[activeIdx].title}
                </span>
              </div>
            </div>
          </div>

          {/* Right Progressive Callouts (40%) */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {ANATOMY_STEPS.map((step, idx) => {
              const active = idx === activeIdx;
              return (
                <div
                  key={step.id}
                  data-step-idx={idx}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "rounded-[6px] border p-6 transition-all duration-300 cursor-pointer",
                    active
                      ? "border-[#e5f200] bg-[#1a1a1d]"
                      : "border-white/[0.08] bg-[#121214]/70 hover:border-white/25"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-mono-tabular text-xs font-bold tracking-[0.16em]",
                        active ? "text-[#e5f200]" : "text-[#a3a3a8]"
                      )}
                    >
                      {step.num}
                    </span>
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        active ? "bg-[#e5f200]" : "bg-white/20"
                      )}
                    />
                  </div>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold uppercase leading-none text-[#f4f4ef]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#a3a3a8]">
                    {step.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
