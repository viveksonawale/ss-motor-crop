"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, CircleCheck } from "kubai-icons-react/line";
import { FITMENT_CATALOG } from "@/data/fitment";
import { HERO_EXHAUST_SYSTEMS, KTM_ACCESSORIES } from "@/data/products";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useToast } from "@/components/ui/ToastProvider";

export function FitmentBay() {
  const [selectedBrandIdx, setSelectedBrandIdx] = useState(0);
  const [selectedModelId, setSelectedModelId] = useState(
    FITMENT_CATALOG[0].models[0].id
  );
  const { showToast } = useToast();

  const currentBrand = FITMENT_CATALOG[selectedBrandIdx];
  const currentModel =
    currentBrand.models.find((m) => m.id === selectedModelId) ??
    currentBrand.models[0];

  const matchingExhausts = HERO_EXHAUST_SYSTEMS.filter((item) =>
    currentModel.productIds.includes(item.id)
  );
  const matchingKtm = KTM_ACCESSORIES.filter((item) =>
    currentModel.productIds.includes(item.id)
  );

  return (
    <section
      id="fitment"
      className="border-b border-white/[0.08] bg-[#121214] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="01"
            eyebrow="Fitment Selector"
            title="Find Your Exact Setup"
            subtitle="Pick your motorcycle brand and model to inspect verified exhaust systems and bolt on hardware."
          />
          <span className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[#a3a3a8]">
            Demo fitment catalog
          </span>
        </div>

        {/* Step 1 & 2 Pill Controls */}
        <div className="mt-10 grid grid-cols-1 gap-6 rounded-[6px] border border-white/[0.09] bg-[#0a0a0b] p-5 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#e5f200]">
              Step 01 Brand
            </span>
            <div className="mt-3 flex flex-wrap gap-2.5" role="group" aria-label="Select motorcycle brand">
              {FITMENT_CATALOG.map((entry, idx) => {
                const active = idx === selectedBrandIdx;
                return (
                  <button
                    key={entry.brand}
                    type="button"
                    onClick={() => {
                      setSelectedBrandIdx(idx);
                      setSelectedModelId(entry.models[0].id);
                    }}
                    className={cn(
                      "rounded-full border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] transition-all cursor-pointer",
                      active
                        ? "border-[#e5f200] bg-[#e5f200] text-[#0a0a0b]"
                        : "border-white/15 bg-[#121214] text-[#f4f4ef] hover:border-[#e5f200]/60"
                    )}
                  >
                    {entry.brand}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#e5f200]">
              Step 02 Model
            </span>
            <div className="mt-3 flex flex-wrap gap-2.5" role="group" aria-label="Select motorcycle model">
              {currentBrand.models.map((model) => {
                const active = model.id === currentModel.id;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => setSelectedModelId(model.id)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] transition-all cursor-pointer",
                      active
                        ? "border-[#e5f200] bg-white/[0.08] text-[#e5f200]"
                        : "border-white/12 bg-[#121214] text-[#a3a3a8] hover:border-white/30 hover:text-[#f4f4ef]"
                    )}
                  >
                    {active && <CircleCheck className="h-3.5 w-3.5" trigger="none" />}
                    <span>{model.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Step 3 Matching Output */}
        <div className="mt-6">
          {matchingExhausts.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {matchingExhausts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    showToast(`${item.name} selected. Full checkout lives on ssmotocorp.com`)
                  }
                  className="group flex flex-col justify-between rounded-[6px] border border-white/[0.09] bg-[#1a1a1d] p-5 text-left transition-all duration-200 hover:border-[#e5f200] cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#e5f200]">
                        {item.series}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#a3a3a8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e5f200]" trigger="none" />
                    </div>
                    <div className="relative my-4 aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#0a0a0b]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 768px) 90vw, 280px"
                        className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase leading-none text-[#f4f4ef]">
                      {item.name}
                    </h3>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between border-t border-white/[0.07] pt-3">
                    <span className="font-mono-tabular text-base font-bold text-[#f4f4ef]">
                      {item.fromPrice ? `From ${formatINR(item.priceInr)}` : formatINR(item.priceInr)}
                    </span>
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[#a3a3a8]">
                      No Tuning
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : matchingKtm.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {matchingKtm.map((acc) => (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() =>
                    showToast(`${acc.name} selected. Full store lives on ssmotocorp.com`)
                  }
                  className="group flex flex-col justify-between rounded-[6px] border border-white/[0.09] bg-[#1a1a1d] p-5 text-left transition-colors hover:border-[#e5f200] cursor-pointer"
                >
                  <div>
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#e5f200]">
                      {acc.bikeModel}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#f4f4ef]">
                      {acc.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#a3a3a8]">{acc.highlight}</p>
                  </div>
                  <div className="mt-5 flex items-baseline justify-between border-t border-white/[0.07] pt-3">
                    <span className="font-mono-tabular text-lg font-bold text-[#f4f4ef]">
                      {formatINR(acc.priceInr)}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-tabular text-xs uppercase text-[#e5f200]">
                      View <ArrowUpRight className="h-3.5 w-3.5" trigger="none" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-start justify-between gap-4 rounded-[6px] border border-dashed border-white/15 bg-[#0a0a0b] p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-display text-2xl font-bold uppercase text-[#f4f4ef]">
                  {currentModel.name}
                </p>
                <p className="mt-1 text-sm text-[#a3a3a8]">
                  {currentModel.statusLabel ??
                    "Model lineup available on the official store."}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  showToast(`Live ${currentModel.name} catalog lives on ssmotocorp.com`)
                }
                className="inline-flex items-center gap-2 rounded-[4px] border border-[#e5f200]/50 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#e5f200] transition-colors hover:bg-[#e5f200] hover:text-[#0a0a0b] cursor-pointer"
              >
                <span>Open Store Catalog</span>
                <ArrowUpRight className="h-4 w-4" trigger="none" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
