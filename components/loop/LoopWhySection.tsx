"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "kubai-icons-react/line";
import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { TextAnimate } from "@/components/ui/text-animate";
import { useToast } from "@/components/ui/ToastProvider";

interface StoryChapter {
  id: string;
  num: string;
  metric: string;
  title: string;
  line: string;
  image: string;
  alt: string;
  isCutout?: boolean;
}

const CHAPTERS: StoryChapter[] = [
  {
    id: "big-bore",
    num: "01",
    metric: "Higher Gas Flow",
    title: "Big Bore Headers",
    line: "Wider diameter pipes let your engine breathe harder and pull cleaner up top.",
    image: "/images/hero/hero-1-clean.png",
    alt: "Close up of SS Motocorp big bore titanium header weld and canister",
  },
  {
    id: "h-pipe",
    num: "02",
    metric: "Balanced Pulses",
    title: "Tuned H Pipe",
    line: "One crossover links both headers to equalize pulses and steady back pressure.",
    image: "/images/generated/scrambler-2x2-cutout.png",
    alt: "SS Motocorp Scrambler 2x2 header crossover system",
    isCutout: true,
  },
  {
    id: "dyno-bump",
    num: "03",
    metric: "No Remap Needed",
    title: "5 to 5.5 BHP Gain*",
    line: "Bolt it straight on. Stronger pull across the revs with zero ECU or filter swaps.",
    image: "/images/hero/hero-2-clean.png",
    alt: "SS Motocorp performance exhaust mounted on Ninja superbike",
  },
  {
    id: "weight-drop",
    num: "04",
    metric: "Up To 14.7 kg Cut*",
    title: "Real Weight Drop",
    line: "Stock 650 twins lug about 20 kg. Lighter cans shave up to 14.7 kg* you feel every turn.",
    image: "/images/generated/fatcans-2x2-clean.png",
    alt: "SS Motocorp Fat Cans 2x2 lightweight exhaust system",
  },
  {
    id: "serviceable",
    num: "05",
    metric: "Removable DB Killer",
    title: "Open & Repackable",
    line: "Built to last beyond sealed cans. Swap packing and tune sound in minutes.",
    image: "/images/generated/titan-2x2-cutout.png",
    alt: "SS Motocorp serviceable titanium muffler assembly",
    isCutout: true,
  },
  {
    id: "304-titanium",
    num: "06",
    metric: "Lifetime 304 Warranty*",
    title: "304 SS & Titanium",
    line: "Rust proof stainless hardware throughout, or step up to handcrafted TITAN.",
    image: "/images/exhaustOnly/20261108_071652.avif",
    alt: "Handcrafted SS Motocorp TITAN full titanium 2x2 exhaust",
  },
];

export function LoopWhySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();
  const { showToast } = useToast();

  const active = CHAPTERS[activeIdx];

  useEffect(() => {
    let raf = 0;

    const updateActiveFromScroll = () => {
      raf = 0;
      const isDesktop = window.innerWidth >= 1024;
      const stageBottom = isDesktop
        ? 0
        : (stageRef.current?.getBoundingClientRect().bottom ?? 0);
      const targetY = isDesktop
        ? window.innerHeight * 0.46
        : stageBottom + (window.innerHeight - stageBottom) * 0.34;
      let closestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;

      chapterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const dist = Math.abs(center - targetY);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIdx(closestIdx);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateActiveFromScroll);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const jumpToChapter = (idx: number) => {
    setActiveIdx(idx);
    const el = chapterRefs.current[idx];
    if (el) {
      const isDesktop = window.innerWidth >= 1024;
      el.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: isDesktop ? "center" : "start",
      });
    }
  };

  return (
    <section
      id="why-ss-motocorp"
      className="relative overflow-x-clip bg-[#0a0a0b] py-16 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80"
        style={{
          background:
            "radial-gradient(ellipse 62% 52% at 50% 0%, rgba(229,242,0,0.07) 0%, rgba(229,242,0,0.02) 48%, rgba(229,242,0,0) 82%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-16">
        {/* Heading Row */}
        <BlurFade inView delay={0.04} duration={0.45} direction="up">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase leading-[0.94] tracking-[-0.025em] text-[#f4f4ef]">
              <TextAnimate
                as="span"
                by="word"
                animation="blurInUp"
                once
                duration={0.42}
                className="inline"
              >
                Why
              </TextAnimate>{" "}
              <span className="text-[#e5f200]">
                <TextAnimate
                  as="span"
                  by="word"
                  animation="blurInUp"
                  once
                  delay={0.1}
                  duration={0.45}
                  className="inline"
                >
                  SS Motocorp
                </TextAnimate>
              </span>
            </h2>

            <button
              type="button"
              onClick={() =>
                showToast("Want to upgrade your bike or build a store like this? Contact Webnoia.")
              }
              className="btn-primary-volt h-10 sm:h-11 px-5 sm:px-6 text-[11px] sm:text-xs uppercase tracking-[0.1em]"
            >
              <span>Ask Our Garage</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" trigger="none" />
            </button>
          </div>
        </BlurFade>

        {/* Scroll Storytelling Split */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16 lg:items-start">
          {/* Sticky Visual Stage (Pinned cleanly under header across mobile, tablet & desktop) */}
          <div
            ref={stageRef}
            className="sticky top-[4.75rem] sm:top-[6.1rem] z-20 -mx-4 bg-[#0a0a0b]/94 px-4 pb-3 pt-2 backdrop-blur-md sm:-mx-10 sm:px-10 lg:top-28 lg:col-span-5 lg:mx-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
          >
            <div className="flex items-end justify-between gap-4 pb-2.5 sm:pb-3.5">
              <div className="relative h-14 sm:h-16 lg:h-20 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={active.num}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block font-mono-tabular text-[clamp(3rem,5vw,4.75rem)] font-bold leading-[0.9] tracking-[-0.04em] text-[#e5f200]"
                  >
                    {active.num}
                  </motion.span>
                </AnimatePresence>
              </div>

              <span className="mb-1 whitespace-nowrap rounded-full bg-[#121214] px-3.5 py-1.5 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.08em] text-[#f4f4ef] ring-1 ring-white/[0.08]">
                <span className="text-[#e5f200]">{active.num}</span> / 0{CHAPTERS.length}
              </span>
            </div>

            {/* Clean Pure Exhaust Photography Frame (zero duplicate caption clutter) */}
            <div className="relative aspect-[16/8] sm:aspect-[21/8] sm:max-h-[260px] lg:aspect-[16/11] lg:max-h-none w-full overflow-hidden rounded-2xl bg-[#121214] shadow-[0_24px_64px_rgba(6,6,9,0.72)] ring-1 ring-white/[0.08]">
              <BorderBeam
                size={150}
                duration={10}
                borderWidth={1.5}
                colorFrom="#e5f200"
                colorTo="#b5bf00"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 68% 58% at 50% 45%, rgba(229,242,0,0.08) 0%, rgba(229,242,0,0) 74%)",
                }}
              />

              {CHAPTERS.map((ch, idx) => {
                const isShown = idx === activeIdx;
                return (
                  <motion.div
                    key={ch.id}
                    aria-hidden={!isShown}
                    initial={false}
                    animate={{
                      opacity: isShown ? 1 : 0,
                      scale: prefersReducedMotion || isShown ? 1 : 1.04,
                    }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={ch.image}
                      alt={ch.alt}
                      fill
                      sizes="(max-width: 1024px) 94vw, 520px"
                      className={cn(
                        ch.isCutout ? "object-contain p-5 sm:p-8" : "object-cover"
                      )}
                    />
                  </motion.div>
                );
              })}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,10,11,0.52) 0%, rgba(10,10,11,0) 100%)",
                }}
              />
            </div>

            {/* Progress Jump Track */}
            <div
              className="mt-3 flex items-center gap-1.5"
              role="group"
              aria-label="Jump to engineering chapter"
            >
              {CHAPTERS.map((ch, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    aria-pressed={isCurrent}
                    aria-label={`Chapter ${ch.num}: ${ch.title}`}
                    onClick={() => jumpToChapter(idx)}
                    className="flex h-7 flex-1 shrink-0 whitespace-nowrap items-center rounded-full cursor-pointer"
                  >
                    <span
                      className={cn(
                        "block h-[3px] w-full rounded-full transition-colors duration-300 motion-reduce:transition-none",
                        isCurrent
                          ? "bg-[#e5f200] shadow-[0_0_10px_rgba(229,242,0,0.65)]"
                          : idx < activeIdx
                            ? "bg-[#e5f200]/45"
                            : "bg-white/[0.16] hover:bg-white/35"
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Spacious Editorial Numbered Storytelling Chapters */}
          <div className="relative z-10 flex flex-col lg:col-span-7">
            {CHAPTERS.map((ch, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={ch.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  onClick={() => jumpToChapter(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      jumpToChapter(idx);
                    }
                  }}
                  className={cn(
                    "group relative flex min-h-[24svh] lg:min-h-[38svh] scroll-mt-[20rem] sm:scroll-mt-[26rem] lg:scroll-mt-32 items-center rounded-2xl px-4 py-8 sm:px-8 sm:py-10 transition-colors duration-300 motion-reduce:transition-none cursor-pointer",
                    isActive
                      ? "bg-[#121214]/90"
                      : "bg-transparent hover:bg-[#121214]/45"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="loop-story-active-bar"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-y-8 left-0 w-[3px] rounded-r-full bg-[#e5f200] shadow-[0_0_14px_rgba(229,242,0,0.75)]"
                    />
                  )}

                  <div className="flex w-full items-start gap-5 sm:gap-9">
                    <span
                      className={cn(
                        "shrink-0 font-mono-tabular text-3xl sm:text-5xl lg:text-6xl font-bold leading-none tracking-[-0.04em] transition-colors duration-300 motion-reduce:transition-none",
                        isActive
                          ? "text-[#e5f200]"
                          : "text-[#a3a3a8]/65 group-hover:text-[#f4f4ef]/80"
                      )}
                    >
                      {ch.num}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3
                          className={cn(
                            "font-display text-xl sm:text-3xl font-black uppercase leading-[1.02] tracking-[-0.02em] transition-colors duration-300 motion-reduce:transition-none",
                            isActive
                              ? "text-[#f4f4ef]"
                              : "text-[#f4f4ef]/75 group-hover:text-[#f4f4ef]"
                          )}
                        >
                          {ch.title}
                        </h3>
                        <span
                          className={cn(
                            "whitespace-nowrap rounded-full px-3 py-1 font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors motion-reduce:transition-none",
                            isActive
                              ? "bg-[#e5f200]/14 text-[#e5f200]"
                              : "bg-white/[0.05] text-[#a3a3a8]"
                          )}
                        >
                          {ch.metric}
                        </span>
                      </div>

                      <p
                        className={cn(
                          "mt-3 max-w-xl text-[15px] sm:text-lg leading-relaxed transition-colors duration-300 motion-reduce:transition-none",
                          isActive ? "text-[#f4f4ef]/90" : "text-[#a3a3a8]"
                        )}
                      >
                        {ch.line}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
