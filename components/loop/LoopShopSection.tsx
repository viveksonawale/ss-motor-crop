"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "kubai-icons-react/line";
import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { MagicCard } from "@/components/ui/magic-card";
import { TextAnimate } from "@/components/ui/text-animate";
import { useToast } from "@/components/ui/ToastProvider";

type ShopCategory = "all" | "interceptor" | "ktm";

interface CatalogCard {
  id: string;
  category: Exclude<ShopCategory, "all">;
  badge?: string;
  flagship?: boolean;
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
    badge: "Save ₹10,000",
    flagship: true,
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
    badge: "Save ₹500",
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
    badge: "Save ₹500",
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

export function LoopShopSection() {
  const [activeTab, setActiveTab] = useState<ShopCategory>("all");
  const { showToast } = useToast();

  const visibleItems =
    activeTab === "all"
      ? SHOP_PRODUCTS
      : SHOP_PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section
      id="interceptor-systems"
      className="relative bg-[#0e0e11] py-14 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-16">
        <BlurFade inView delay={0.04} duration={0.45} direction="up">
          <div className="flex flex-col gap-5 sm:gap-6">
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black uppercase leading-[0.98] tracking-[-0.02em] text-[#f4f4ef]">
              <TextAnimate
                as="span"
                by="word"
                animation="blurInUp"
                once
                duration={0.45}
                className="inline"
              >
                Performance Exhausts &
              </TextAnimate>{" "}
              <span className="text-[#e5f200]">
                <TextAnimate
                  as="span"
                  by="word"
                  animation="blurInUp"
                  once
                  delay={0.14}
                  duration={0.45}
                  className="inline"
                >
                  Touring Gear
                </TextAnimate>
              </span>
            </h2>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="no-scrollbar max-w-full overflow-x-auto">
                <div
                  role="group"
                  aria-label="Filter shop products"
                  className="inline-flex flex-nowrap items-center gap-1 rounded-full bg-[#0a0a0b] p-1 ring-1 ring-white/[0.08]"
                >
                  {CATEGORY_TABS.map((tab) => {
                    const active = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                          "relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer",
                          active
                            ? "text-[#0a0a0b]"
                            : "text-[#a3a3a8] hover:text-[#f4f4ef]"
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="loop-shop-tab-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-[#e5f200] shadow-[0_0_18px_rgba(229,242,0,0.28)]"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  showToast("Full SS Motocorp catalog concept built by Webnoia.")
                }
                className="inline-flex h-10 w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white/[0.06] px-5 text-xs font-bold uppercase tracking-[0.12em] text-[#e5f200] transition-all hover:bg-[#e5f200] hover:text-[#0a0a0b] cursor-pointer"
              >
                <span>View All</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" trigger="none" />
              </button>
            </div>
          </div>
        </BlurFade>

        <motion.div
          layout
          className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <div className="relative h-full rounded-2xl transition-transform duration-300 hover:-translate-y-1">
                  <MagicCard
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      showToast(`${item.title}. Concept store demo by Webnoia.`)
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        showToast(`${item.title}. Concept store demo by Webnoia.`);
                      }
                    }}
                    surfaceColor="#121214"
                    gradientSize={260}
                    gradientFrom="#e5f200"
                    gradientTo="#b5bf00"
                    gradientColor="rgba(229, 242, 0, 0.1)"
                    gradientOpacity={0.9}
                    className="flex h-full flex-col rounded-2xl shadow-[0_16px_42px_rgba(6,6,9,0.58)] ring-1 ring-white/[0.06] cursor-pointer"
                  >
                    <div className="flex h-full flex-col justify-between p-4 sm:p-6">
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0a0a0b]">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(244,244,239,0.06)_0%,rgba(244,244,239,0)_72%)]"
                        />
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 92vw, 440px"
                          className={cn(
                            "transition-transform duration-500 ease-out group-hover:scale-105",
                            item.isCutout ? "object-contain p-5" : "object-cover"
                          )}
                        />
                        {item.badge && (
                          <span className="absolute bottom-3 left-3 whitespace-nowrap rounded-full bg-[#e5f200] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#0a0a0b] shadow-[0_6px_18px_rgba(6,6,9,0.55)]">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 sm:mt-5 font-display text-xl sm:text-2xl font-extrabold uppercase leading-[1.06] tracking-[-0.01em] text-[#f4f4ef] transition-colors group-hover:text-[#e5f200]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs font-medium text-[#a3a3a8]">
                        {item.subtitle}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.highlights.map((hl) => (
                          <span
                            key={hl}
                            className="rounded-full bg-white/[0.05] px-3 py-1 text-[11px] font-medium text-[#f4f4ef]/88"
                          >
                            {hl}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-2">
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
                          className="h-4 w-4 shrink-0 text-[#a3a3a8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e5f200]"
                          trigger="none"
                        />
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 rounded-full bg-[#0a0a0b] p-1.5 pl-4 ring-1 ring-white/[0.06]">
                        <span className="truncate font-mono-tabular text-[11px] sm:text-xs text-[#a3a3a8]">
                          EMI{" "}
                          <span className="font-semibold text-[#e5f200]">
                            {item.emiMonthly}
                          </span>
                        </span>
                        <span className="btn-primary-volt px-4 py-1.5 text-[11px] uppercase tracking-wide">
                          Buy on EMI
                        </span>
                      </div>
                    </div>
                    </div>
                  </MagicCard>
                  {item.flagship && (
                    <BorderBeam
                      size={150}
                      duration={7}
                      borderWidth={1.5}
                      colorFrom="#e5f200"
                      colorTo="#b5bf00"
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
