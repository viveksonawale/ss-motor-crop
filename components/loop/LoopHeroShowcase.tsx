"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Pause,
  Play,
} from "kubai-icons-react/line";
import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { useIgnitionAudio } from "@/components/providers/IgnitionAudioProvider";
import { useToast } from "@/components/ui/ToastProvider";

const HERO_SLIDES = [
  {
    id: "gt-titanium",
    label: "GT 650 Titanium Exhaust",
    image: "/images/hero/hero-1-clean.png",
    alt: "SS Motocorp Titanium exhaust with carbon end cap mounted on Continental GT 650",
  },
  {
    id: "superbike-titanium",
    label: "Superbike Ninja Exhaust",
    image: "/images/hero/hero-2-clean.png",
    alt: "SS Motocorp titanium and carbon exhaust mounted on Ninja superbike",
  },
] as const;

const SLIDE_MS = 3500;
const EQ_BARS = [0.45, 0.9, 0.65, 1.0, 0.55];

export function LoopHeroShowcase() {
  const [slideIdx, setSlideIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { isPlaying, energy, toggleIgnition } = useIgnitionAudio();
  const { showToast } = useToast();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_MS);
    return () => clearInterval(timer);
  }, [slideIdx, prefersReducedMotion]);

  return (
    <section
      id="showcase"
      aria-label="SS Motocorp Hero Showcase"
      className="relative flex min-h-[82svh] sm:min-h-[92svh] flex-col justify-between overflow-hidden bg-[#0a0a0b] pb-16 pt-24 sm:pb-24 sm:pt-32"
    >
      {/* Full-bleed exhaust photography with grouped opacity cross-fade & subtle slow drift */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-10 sm:top-16">
        <div className="relative h-full w-full overflow-hidden">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === slideIdx;
            return (
              <motion.div
                key={slide.id}
                aria-hidden={!isActive}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: prefersReducedMotion || isActive ? 1 : 1.045,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.95,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0 will-change-transform motion-reduce:transform-none"
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className="object-cover object-[76%_35%] sm:object-[100%_24%]"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Eased multi-stop left legibility scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[92%] sm:w-[58%] lg:w-[48%]"
          style={{
            background:
              "linear-gradient(to right, rgba(10,10,11,0.92) 0%, rgba(10,10,11,0.78) 28%, rgba(10,10,11,0.46) 54%, rgba(10,10,11,0.16) 78%, rgba(10,10,11,0) 100%)",
          }}
        />
        {/* Eased multi-stop bottom blend into proof band */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-36 sm:h-32"
          style={{
            background:
              "linear-gradient(to top, rgba(10,10,11,1) 0%, rgba(10,10,11,0.84) 24%, rgba(10,10,11,0.44) 56%, rgba(10,10,11,0.12) 82%, rgba(10,10,11,0) 100%)",
          }}
        />

        {/* Subtle acoustic glow synced to live GT 650 audio */}
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: isPlaying ? 0.28 + energy * 0.42 : 0,
            background:
              "radial-gradient(circle at 68% 50%, rgba(229,242,0,0.22) 0%, rgba(229,242,0,0.06) 36%, rgba(229,242,0,0) 64%)",
          }}
        />
      </div>

      {/* Subtle architectural ghost word behind text column for studio depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 sm:left-10 lg:left-16 top-1/2 -translate-y-1/2 select-none font-display text-[20vw] sm:text-[15vw] lg:text-[12vw] font-black italic uppercase leading-none tracking-[-0.04em] text-[#f4f4ef]/[0.035]"
      >
        TITAN
      </div>

      {/* Main Left Content with Magic UI BlurFade + ShimmerButton */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-4 sm:px-10 lg:px-16">
        <div className="max-w-xl">
          <h1 className="font-display text-[clamp(2.75rem,1.7rem+4.8vw,5.75rem)] font-black italic uppercase leading-[0.89] tracking-[-0.03em] text-[#f4f4ef]">
            <TextAnimate
              as="span"
              by="word"
              animation="blurInUp"
              startOnView={false}
              duration={0.42}
              className="block"
            >
              Built To
            </TextAnimate>
            <span className="block text-[#e5f200]">
              <TextAnimate
                as="span"
                by="word"
                animation="blurInUp"
                startOnView={false}
                delay={0.14}
                duration={0.42}
                className="inline"
              >
                Be Heard.
              </TextAnimate>
            </span>
          </h1>

          <BlurFade delay={0.14} duration={0.5} offset={12} direction="up">
            <p className="mt-4 sm:mt-5 max-w-sm sm:max-w-md text-[15px] sm:text-lg font-medium leading-relaxed text-[#f4f4ef]/90">
              <span className="font-bold text-[#e5f200]">Meet TITAN</span>{" "}
              Titanium 2×2 Full System for Interceptor &amp; GT.
            </p>
          </BlurFade>

          <BlurFade delay={0.22} duration={0.5} offset={12} direction="up">
            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={() =>
                  showToast("Explore SS Motocorp concept design crafted by Webnoia.")
                }
                className="btn-primary-volt group relative h-11 sm:h-12 overflow-hidden px-6 sm:px-7 text-xs sm:text-sm uppercase tracking-[0.06em]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 @container-[size] overflow-hidden rounded-[inherit] motion-reduce:hidden"
                >
                  <span
                    className="animate-shimmer-slide absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/40 to-transparent"
                    style={{ "--speed": "2.8s" } as React.CSSProperties}
                  />
                </span>
                <span className="relative z-10 inline-flex items-center gap-2 text-[#0a0a0b]">
                  <span>Explore Products</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    trigger="none"
                  />
                </span>
              </button>

              <button
                type="button"
                onClick={toggleIgnition}
                aria-label={isPlaying ? "Pause GT 650 sound" : "Hear GT 650 sound"}
                className={cn(
                  "group inline-flex h-11 sm:h-12 shrink-0 items-center gap-3 whitespace-nowrap rounded-full px-4 pr-5 text-sm font-semibold backdrop-blur-md transition-all cursor-pointer",
                  isPlaying
                    ? "bg-[#e5f200]/16 text-[#e5f200] ring-1 ring-[#e5f200]/65"
                    : "bg-[#121214]/70 text-[#f4f4ef] ring-1 ring-white/[0.18] hover:ring-[#e5f200]/70 hover:text-[#e5f200]"
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full transition-colors",
                    isPlaying
                      ? "bg-[#e5f200] text-[#0a0a0b]"
                      : "bg-white/[0.1] text-[#f4f4ef] group-hover:bg-[#e5f200] group-hover:text-[#0a0a0b]"
                  )}
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" trigger="none" />
                  ) : (
                    <Play className="h-3.5 w-3.5" trigger="none" />
                  )}
                </span>
                <span>{isPlaying ? "Stop Sound" : "Hear Sound"}</span>
                {/* Live 5-bar acoustic waveform reacting to real WAV energy */}
                <span
                  aria-hidden="true"
                  className="inline-flex h-4 items-end gap-[2px]"
                >
                  {EQ_BARS.map((mult, i) => {
                    const heightPct = isPlaying
                      ? Math.max(24, Math.min(100, Math.round((0.28 + energy * 0.9) * mult * 100)))
                      : 26;
                    return (
                      <span
                        key={i}
                        className={cn(
                          "w-[2.5px] rounded-full transition-all duration-100",
                          isPlaying ? "bg-[#e5f200]" : "bg-[#f4f4ef]/35"
                        )}
                        style={{ height: `${heightPct}%` }}
                      />
                    );
                  })}
                </span>
              </button>
            </div>
          </BlurFade>
        </div>
      </div>

      {/* Bottom Row: Scroll Down Left & Timed Progress Slide Bars Right */}
      <div className="relative z-10 mx-auto mt-8 sm:mt-10 w-full max-w-[1440px] px-4 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#shop"
            className="group inline-flex shrink-0 items-center gap-2.5 sm:gap-3 whitespace-nowrap rounded-full text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a3a3a8] transition-colors hover:text-[#e5f200]"
          >
            <span className="flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-white/15 transition-colors group-hover:ring-[#e5f200]">
              <ArrowDown className="h-3.5 w-3.5" trigger="none" />
            </span>
            <span>Scroll Down</span>
          </a>

          <div
            className="flex items-center gap-3"
            role="group"
            aria-label="Hero exhaust slides"
          >
            <span className="hidden sm:inline font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#a3a3a8]">
              <span className="text-[#e5f200]">0{slideIdx + 1}</span> / 0{HERO_SLIDES.length}
            </span>
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => {
                const active = idx === slideIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={slide.label}
                    aria-pressed={active}
                    className="flex min-h-10 min-w-10 shrink-0 whitespace-nowrap items-center justify-center rounded-full cursor-pointer"
                  >
                    <span
                      className={cn(
                        "relative block h-[3px] overflow-hidden rounded-full bg-white/25 transition-all duration-300",
                        active ? "w-12" : "w-6 hover:bg-white/50"
                      )}
                    >
                      {active &&
                        (prefersReducedMotion ? (
                          <span className="absolute inset-0 rounded-full bg-[#e5f200]" />
                        ) : (
                          <motion.span
                            key={`progress-${slideIdx}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                            className="absolute inset-0 origin-left rounded-full bg-[#e5f200]"
                          />
                        ))}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
