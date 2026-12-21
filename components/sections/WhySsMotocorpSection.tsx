"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Flame,
  Gauge,
  Layers,
  Sliders,
  Wrench,
  Zap,
} from "kubai-icons-react/line";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/ToastProvider";
import {
  Exhaust3DViewer,
  type ExhaustFocusId,
} from "@/components/sections/Exhaust3DViewer";

interface WhyPoint {
  id: ExhaustFocusId;
  num: string;
  badge: string;
  title: string;
  copy: string;
  icon: ExhaustFocusId;
}

const WHY_POINTS: WhyPoint[] = [
  {
    id: "big-bore",
    num: "01",
    badge: "Higher Gas Flow",
    title: "Big Bore Header Pipes",
    copy: "Stock Royal Enfield pipes choke the twin when you open the throttle. We run wider diameter headers than stock and most aftermarket rivals so your engine breathes freely and pulls harder.",
    icon: "big-bore",
  },
  {
    id: "h-pipe",
    num: "02",
    badge: "Pulse Equalization",
    title: "H Pipe Pressure Balance",
    copy: "Both cylinders work together through a tuned H joint crossover. It scavenges spent gases faster, balances pulses between headers, and keeps back pressure right where your twin wants it.",
    icon: "h-pipe",
  },
  {
    id: "dyno-bump",
    num: "03",
    badge: "Bolt On Gain",
    title: "Real 5 to 5.5 BHP Bump*",
    copy: "You do not need an expensive ECU remap or air filter swap just to feel the upgrade. Bolt it on and ride out with roughly 5 to 5.5 BHP extra punch depending on your setup.",
    icon: "dyno-bump",
  },
  {
    id: "weight-drop",
    num: "04",
    badge: "Drop Up To 14.7 kg*",
    title: "Serious Weight Reduction",
    copy: "Stock 650 twin hardware weighs around 20 kg. Our 2x2 Fat Cans drop weight down to 10 kg and 2x1 Short Cans hit 5 kg, giving you 11.2 to 14.7 kg savings you feel at every corner.",
    icon: "weight-drop",
  },
  {
    id: "serviceable",
    num: "05",
    badge: "Built To Maintain",
    title: "Openable & Repackable Cans",
    copy: "Sealed cans turn into scrap once the packing burns out. Ours open cleanly so you can repack them for years, plus removable DB killers let you dial loudness in minutes.",
    icon: "serviceable",
  },
  {
    id: "304-titanium",
    num: "06",
    badge: "304 SS & Titan",
    title: "304 Stainless & Titanium",
    copy: "Every core build uses rust proof 304 stainless steel across headers, flanges, baffles, brackets, and fasteners with billet aluminum end caps. Want lighter still? Step up to handcrafted TITAN.",
    icon: "304-titanium",
  },
];

function PointGlyph({ icon }: { icon: ExhaustFocusId }) {
  const cls = "h-4 w-4 text-[#0a0a0b]";
  switch (icon) {
    case "big-bore":
      return <Flame className={cls} trigger="none" />;
    case "h-pipe":
      return <Sliders className={cls} trigger="none" />;
    case "dyno-bump":
      return <Zap className={cls} trigger="none" />;
    case "weight-drop":
      return <Gauge className={cls} trigger="none" />;
    case "serviceable":
      return <Wrench className={cls} trigger="none" />;
    default:
      return <Layers className={cls} trigger="none" />;
  }
}

export function WhySsMotocorpSection() {
  const [activeId, setActiveId] = useState<ExhaustFocusId>("big-bore");
  const { showToast } = useToast();

  return (
    <section
      id="why-ss-motocorp"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#0a0a0b] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(229,242,0,0.07),transparent_80%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase leading-[0.95] tracking-[-0.02em] text-[#f4f4ef]">
            Why <span className="text-[#e5f200]">SS Motocorp</span>
          </h2>

          <button
            type="button"
            onClick={() =>
              showToast("Want to upgrade your bike or build a store like this? Contact Webnoia.")
            }
            className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[#e5f200] px-6 text-xs font-bold uppercase tracking-[0.1em] text-[#0a0a0b] shadow-[0_0_24px_rgba(229,242,0,0.22)] transition-all hover:bg-[#f1ff4d] hover:scale-[1.02] cursor-pointer"
          >
            <span>Ask Our Garage</span>
            <ArrowUpRight className="h-4 w-4" trigger="none" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive 6 Engineering Points */}
          <div className="flex flex-col gap-3.5 lg:col-span-6">
            {WHY_POINTS.map((point) => {
              const isActive = activeId === point.id;
              return (
                <button
                  key={point.id}
                  type="button"
                  onClick={() => setActiveId(point.id)}
                  onMouseEnter={() => setActiveId(point.id)}
                  className={cn(
                    "group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 cursor-pointer",
                    isActive
                      ? "border-[#e5f200] bg-gradient-to-r from-[#18181d] to-[#111114] shadow-[0_14px_40px_rgba(0,0,0,0.5)]"
                      : "border-white/[0.09] bg-[#121214]/80 hover:border-white/25"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300",
                        isActive
                          ? "bg-[#e5f200] scale-105"
                          : "bg-gradient-to-br from-[#f1ff4d]/85 to-[#b5bf00]/85"
                      )}
                    >
                      <PointGlyph icon={point.icon} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3
                          className={cn(
                            "font-display text-xl font-extrabold uppercase leading-tight tracking-[-0.01em] transition-colors",
                            isActive ? "text-[#e5f200]" : "text-[#f4f4ef]"
                          )}
                        >
                          {point.title}
                        </h3>
                        <span className="rounded-full border border-white/12 bg-[#0a0a0b] px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.1em] text-[#e5f200]">
                          {point.badge}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-[#a3a3a8]">
                        {point.copy}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Interactive 3D Only Exhaust Stage */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-gradient-to-b from-[#16161a] via-[#0e0e11] to-[#0a0a0b] shadow-[0_28px_70px_rgba(0,0,0,0.7)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_45%,rgba(229,242,0,0.09),transparent_72%)]"
              />
              <Exhaust3DViewer activeFocus={activeId} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
