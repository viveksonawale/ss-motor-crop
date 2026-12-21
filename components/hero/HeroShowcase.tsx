"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Pause,
  Play,
} from "kubai-icons-react/line";
import { cn } from "@/lib/utils";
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

export function HeroShowcase() {
  const [slideIdx, setSlideIdx] = useState(0);
  const { isPlaying, energy, toggleIgnition } = useIgnitionAudio();
  const { showToast } = useToast();

  const activeSlide = HERO_SLIDES[slideIdx];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [slideIdx]);

  return (
    <section
      id="showcase"
      aria-label="SS Motocorp Hero Showcase"
      className="relative flex min-h-[88svh] flex-col justify-between overflow-hidden bg-[#0a0a0b] pb-20 pt-28 sm:pb-24 sm:pt-32"
    >
      {/* Full-Bleed Hero Exhaust Photography */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-12 sm:top-16">
        <div
          key={activeSlide.id}
          className="absolute inset-0 animate-in fade-in duration-500"
        >
          <Image
            src={activeSlide.image}
            alt={activeSlide.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_30%] sm:object-[100%_25%]"
          />
        </div>

        {/* Light legibility fade only on mobile/far-left text zone + subtle bottom seam */}
        <div className="absolute inset-y-0 left-0 w-3/4 sm:w-[44%] bg-gradient-to-r from-[#0a0a0b]/85 via-[#0a0a0b]/35 to-transparent lg:from-[#0a0a0b]/55 lg:via-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a0a0b] to-transparent" />

        {/* Subtle Acoustic Glow Pulse when Engine Audio Plays */}
        <div
          className="absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: isPlaying ? 0.25 + energy * 0.4 : 0,
            background:
              "radial-gradient(circle at 66% 52%, rgba(229,242,0,0.2), transparent 50%)",
          }}
        />
      </div>

      {/* Main Left Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="max-w-lg">
          <h1 className="font-display text-[clamp(3rem,1.9rem+4.5vw,5.4rem)] font-black italic uppercase leading-[0.9] tracking-[-0.03em] text-[#f4f4ef]">
            Built To
            <br />
            <span className="text-[#e5f200]">Be Heard.</span>
          </h1>

          <p className="mt-5 max-w-md text-base sm:text-lg font-medium leading-relaxed text-[#f4f4ef]/90">
            <span className="font-bold text-[#e5f200]">Meet TITAN</span>{" "}
            Titanium 2×2 Full System for Interceptor &amp; GT.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() =>
                showToast("Explore SS Motocorp concept design crafted by Webnoia.")
              }
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#e5f200] px-7 text-xs sm:text-sm font-bold uppercase tracking-[0.06em] text-[#0a0a0b] shadow-[0_0_28px_rgba(229,242,0,0.28)] transition-all hover:bg-[#f1ff4d] hover:scale-[1.02] cursor-pointer"
            >
              <span>Explore Products</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                trigger="none"
              />
            </button>

            <button
              type="button"
              onClick={toggleIgnition}
              aria-label={isPlaying ? "Pause GT 650 sound" : "Hear GT 650 sound"}
              className="group inline-flex items-center gap-3 text-sm font-semibold text-[#f4f4ef] transition-colors hover:text-[#e5f200] cursor-pointer"
            >
              <span
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border transition-all",
                  isPlaying
                    ? "border-[#e5f200] bg-[#e5f200] text-[#0a0a0b]"
                    : "border-white/30 bg-white/[0.06] text-[#f4f4ef] group-hover:border-[#e5f200]"
                )}
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" trigger="none" />
                ) : (
                  <Play className="h-4 w-4" trigger="none" />
                )}
              </span>
              <span>{isPlaying ? "Stop Sound" : "Hear Sound"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Scroll Down Left & Horizontal Slide Bars Right */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between">
          <a
            href="#interceptor-systems"
            className="group inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a3a3a8] transition-colors hover:text-[#e5f200]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-[#e5f200]">
              <ArrowDown className="h-3.5 w-3.5" trigger="none" />
            </span>
            <span>Scroll Down</span>
          </a>

          <div
            className="flex items-center gap-2.5"
            role="group"
            aria-label="Hero exhaust slides"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === slideIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={slide.label}
                  aria-pressed={active}
                  className="py-2 cursor-pointer"
                >
                  <span
                    className={cn(
                      "block h-[3px] rounded-full transition-all duration-300",
                      active
                        ? "w-9 bg-[#e5f200]"
                        : "w-6 bg-white/35 hover:bg-white/70"
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
