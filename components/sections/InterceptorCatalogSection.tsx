"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "kubai-icons-react/line";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/ToastProvider";

type ShopCategory = "all" | "interceptor" | "ktm";

interface CatalogCard {
  id: string;
  category: Exclude<ShopCategory, "all">;
  badge?: string;
  title: string;
  subtitle: string;
  image: string;
  isCutout?: boolean;
  compareAtText?: string;
  priceText: string;
  emiMonthly: string;
  highlights: [string, string];
}

const SHOP_PRODUCTS: CatalogCard[] = [
  {
    id: "titan-series",
    category: "interceptor",
    badge: "Sale",
    title: "Full Titanium 2x2 Full System Exhaust",
    subtitle: "Royal Enfield Interceptor 650 & Continental GT 650",
    image: "/images/exhaustOnly/20261108_071652.avif",
    compareAtText: "Rs. 80,000.00 INR",
    priceText: "Rs. 70,000.00 INR",
    emiMonthly: "₹9,009/mo",
    highlights: ["5+ BHP Power Gain*", "Zero Tuning Needed"],
  },
  {
    id: "scrambler-limited",
    category: "interceptor",
    badge: "Limited Run",
    title: "Scrambler Style 2x2 Full System Exhaust",
    subtitle: "Royal Enfield Interceptor 650 & Continental GT 650",
    image: "/images/generated/scrambler-2x2-cutout.png",
    isCutout: true,
    priceText: "From Rs. 39,000.00 INR",
    emiMonthly: "₹5,019/mo",
    highlights: ["304 Stainless Steel", "Removable DB Killers"],
  },
  {
    id: "fat-cans-2x2",
    category: "interceptor",
    title: "2x2 Full System Exhaust With Fat Cans",
    subtitle: "Royal Enfield Interceptor 650 & Continental GT 650",
    image: "/images/generated/fatcans-2x2-clean.png",
    priceText: "From Rs. 36,000.00 INR",
    emiMonthly: "₹4,633/mo",
    highlights: ["Repackable Body*", "Lifetime 304 Warranty*"],
  },
  {
    id: "ktm-crash-guards",
    category: "ktm",
    badge: "Sale",
    title: "Clip On Crash Guards",
    subtitle: "2025 New KTM Adventure 390",
    image: "/images/ktm/crash-guards.jpg",
    compareAtText: "Rs. 6,999.00 INR",
    priceText: "Rs. 6,499.00 INR",
    emiMonthly: "₹836/mo",
    highlights: ["Frame Mounted Armor", "Trail Impact Protection"],
  },
  {
    id: "ktm-tail-rack",
    category: "ktm",
    badge: "Sale",
    title: "Touring Tail Rack",
    subtitle: "2025 New KTM Adventure 390",
    image: "/images/ktm/tail-rack.jpg",
    compareAtText: "Rs. 5,999.00 INR",
    priceText: "Rs. 5,499.00 INR",
    emiMonthly: "₹708/mo",
    highlights: ["Heavy Duty Top Plate", "Tie Down Ready"],
  },
  {
    id: "ktm-radiator-guard",
    category: "ktm",
    title: "Radiator Guard",
    subtitle: "2025 New KTM Adventure 390",
    image: "/images/ktm/radiator-guard.jpg",
    priceText: "Rs. 1,900.00 INR",
    emiMonthly: "₹475/mo",
    highlights: ["High Airflow Mesh", "Stone & Debris Shield"],
  },
];

const CATEGORY_TABS: { id: ShopCategory; label: string }[] = [
  { id: "all", label: "All Gear" },
  { id: "interceptor", label: "Interceptor & GT 650" },
  { id: "ktm", label: "KTM Adventure 390" },
];

export function InterceptorCatalogSection() {
  const [activeTab, setActiveTab] = useState<ShopCategory>("all");
  const { showToast } = useToast();

  const visibleItems =
    activeTab === "all"
      ? SHOP_PRODUCTS
      : SHOP_PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section
      id="interceptor-systems"
      className="relative border-b border-white/[0.08] bg-[#0e0e11] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-6">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase leading-[0.95] tracking-[-0.02em] text-[#f4f4ef]">
            Performance Exhausts &amp;{" "}
            <span className="text-[#e5f200]">Touring Gear</span>
          </h2>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter shop products"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/12 bg-[#0a0a0b] p-1"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-all cursor-pointer",
                      active
                        ? "bg-[#e5f200] text-[#0a0a0b]"
                        : "text-[#a3a3a8] hover:text-[#f4f4ef]"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                showToast("Full SS Motocorp catalog concept built by Webnoia.")
              }
              className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-5 text-xs font-bold uppercase tracking-[0.12em] text-[#e5f200] transition-all hover:border-[#e5f200] hover:bg-[#e5f200] hover:text-[#0a0a0b] cursor-pointer"
            >
              <span>View All</span>
              <ArrowUpRight className="h-4 w-4" trigger="none" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              onClick={() =>
                showToast(`${item.title}. Concept store demo by Webnoia.`)
              }
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-b from-[#17171b] to-[#0a0a0b] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e5f200]/80 hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)] cursor-pointer"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-32 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(ellipse 75% 80% at 50% 0%, rgba(229,242,0,0.12), transparent 80%)",
                }}
              />

              <div className="relative z-10">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.06] bg-[#0a0a0b]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.06),transparent_70%)]"
                  />
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 92vw, 440px"
                    className={cn(
                      "transition-transform duration-500 group-hover:scale-105",
                      item.isCutout ? "object-contain p-5" : "object-cover"
                    )}
                  />
                  {item.badge && (
                    <span className="absolute bottom-3 left-3 rounded-full bg-[#e5f200] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#0a0a0b] shadow-md">
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-2xl font-extrabold uppercase leading-[1.02] tracking-[-0.01em] text-[#f4f4ef] transition-colors group-hover:text-[#e5f200]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#a3a3a8]">{item.subtitle}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-[#f4f4ef]/85"
                    >
                      {hl}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-6 border-t border-white/[0.08] pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2.5 font-mono-tabular">
                    <span className="text-lg sm:text-xl font-bold text-[#f4f4ef]">
                      {item.priceText}
                    </span>
                    {item.compareAtText && (
                      <span className="text-xs text-[#a3a3a8] line-through">
                        {item.compareAtText}
                      </span>
                    )}
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#a3a3a8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e5f200]"
                    trigger="none"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 rounded-full border border-white/12 bg-[#0a0a0b] p-1.5 pl-4">
                  <span className="font-mono-tabular text-xs text-[#a3a3a8]">
                    EMI from{" "}
                    <span className="font-semibold text-emerald-400">
                      {item.emiMonthly}
                    </span>
                  </span>
                  <span className="rounded-full bg-[#e5f200] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-[#0a0a0b] transition-colors group-hover:bg-[#f1ff4d]">
                    Buy on EMI
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
