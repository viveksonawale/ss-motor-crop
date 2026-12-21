"use client";

import { ArrowUpRight, ShieldCheck } from "kubai-icons-react/line";
import { KTM_ACCESSORIES } from "@/data/products";
import { formatINR } from "@/lib/format";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useToast } from "@/components/ui/ToastProvider";

export function TouringSection() {
  const { showToast } = useToast();

  return (
    <section
      id="touring"
      className="border-b border-white/[0.08] bg-[#121214] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            eyebrow="Touring & Protection"
            title="2025 KTM Adventure 390 Hardware"
            subtitle="Beyond exhausts, SS Motocorp builds heavy duty protection and luggage mounting hardware for long distance trail riders."
          />
          <button
            type="button"
            onClick={() =>
              showToast("Full KTM Adventure catalog lives on ssmotocorp.com")
            }
            className="inline-flex items-center gap-2 self-start rounded-[4px] border border-white/15 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f4f4ef] transition-colors hover:border-[#e5f200] hover:text-[#e5f200] cursor-pointer"
          >
            <span>View All Touring Parts</span>
            <ArrowUpRight className="h-4 w-4" trigger="none" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {KTM_ACCESSORIES.map((item) => (
            <article
              key={item.id}
              onClick={() =>
                showToast(`${item.name} is a demo card. Full store lives on ssmotocorp.com`)
              }
              className="group flex flex-col justify-between rounded-[6px] border border-white/[0.09] bg-[#0a0a0b] p-6 sm:p-7 transition-colors duration-200 hover:border-[#e5f200] cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#e5f200]">
                    <ShieldCheck className="h-4 w-4" trigger="none" />
                    {item.material}
                  </span>
                  {item.badge && (
                    <span className="rounded-[2px] bg-[#e5f200] px-2 py-0.5 font-mono-tabular text-[10px] font-bold uppercase tracking-[0.12em] text-[#0a0a0b]">
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-3xl font-bold uppercase leading-none text-[#f4f4ef]">
                  {item.name}
                </h3>
                <p className="mt-1.5 font-mono-tabular text-xs uppercase tracking-[0.08em] text-[#a3a3a8]">
                  {item.bikeModel}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#a3a3a8]">
                  {item.highlight}
                </p>
              </div>

              <div className="mt-8 flex items-baseline justify-between border-t border-white/[0.08] pt-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono-tabular text-xl font-bold text-[#f4f4ef]">
                    {formatINR(item.priceInr)}
                  </span>
                  {item.compareAtInr && (
                    <span className="font-mono-tabular text-sm text-[#a3a3a8] line-through">
                      {formatINR(item.compareAtInr)}
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 font-mono-tabular text-xs uppercase tracking-[0.12em] text-[#a3a3a8] transition-colors group-hover:text-[#e5f200]">
                  Inspect <ArrowUpRight className="h-3.5 w-3.5" trigger="none" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
