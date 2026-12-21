"use client";

import { MARQUEE_CLAIMS } from "@/data/usps";

export function UspMarquee() {
  return (
    <section
      aria-label="SS Motocorp Engineering Guarantees"
      className="marquee-wrap relative overflow-hidden border-b border-white/[0.08] bg-[#000000] py-4"
    >
      <div className="flex w-max animate-marquee items-center gap-8">
        {[...MARQUEE_CLAIMS, ...MARQUEE_CLAIMS].map((claim, i) => (
          <div key={`${claim}-${i}`} className="flex items-center gap-8 shrink-0">
            <span className="font-mono-tabular text-xs font-medium uppercase tracking-[0.14em] text-[#f4f4ef]">
              {claim}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 bg-[#e5f200]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
