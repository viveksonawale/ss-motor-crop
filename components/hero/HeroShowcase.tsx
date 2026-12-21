"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import {
  ArrowUpRight,
  AudioLines,
  BadgeVerified,
  Flame,
  Layers,
  Pause,
  Play,
  Sliders,
  Truck,
  Wrench,
  Zap,
} from "kubai-icons-react/line";
import { HERO_EXHAUST_SYSTEMS } from "@/data/products";
import { cn } from "@/lib/utils";
import { useIgnitionAudio } from "@/components/providers/IgnitionAudioProvider";
import { useToast } from "@/components/ui/ToastProvider";
import { StageBackdropCanvas } from "@/components/hero/StageBackdropCanvas";

const HERO_LEFT_POINTS = [
  { label: "Free Shipping", icon: "shipping" },
  { label: "Lifetime Warranty", icon: "warranty" },
  { label: "Distinctive Sound", icon: "sound" },
  { label: "5+ BHP Gain", icon: "power" },
] as const;

const HERO_RIGHT_POINTS = [
  { label: "304 Stn Steel", icon: "steel" },
  { label: "No Tuning or Mods", icon: "tuning" },
  { label: "Removable DB Killers", icon: "dbkiller" },
  { label: "Repackable Exhausts", icon: "repack" },
] as const;

function PointIcon({ type }: { type: string }) {
  const cls = "h-3.5 w-3.5 shrink-0 text-[#e5f200]";
  switch (type) {
    case "shipping":
      return <Truck className={cls} trigger="none" />;
    case "warranty":
      return <BadgeVerified className={cls} trigger="none" />;
    case "sound":
      return <AudioLines className={cls} trigger="none" />;
    case "power":
      return <Zap className={cls} trigger="none" />;
    case "steel":
      return <Layers className={cls} trigger="none" />;
    case "tuning":
      return <Flame className={cls} trigger="none" />;
    case "dbkiller":
      return <Sliders className={cls} trigger="none" />;
    default:
      return <Wrench className={cls} trigger="none" />;
  }
}

const BIKE_HERO_SLIDES = [
  {
    id: "gt650-hero",
    ghostWord: "GT 650",
    centerImage: "/images/generated/bike-gt650-cutout.png",
    centerAlt: "Royal Enfield Continental GT 650 equipped with titanium exhaust",
    leftImage: "/images/generated/bike-bullet-cutout.png",
    leftAlt: "Royal Enfield Bullet facing right",
    rightImage: "/images/generated/bike-superbike-cutout.png",
    rightAlt: "Sport Superbike facing right",
  },
  {
    id: "bullet-hero",
    ghostWord: "BULLET",
    centerImage: "/images/generated/bike-bullet-cutout.png",
    centerAlt: "Custom Royal Enfield Bullet equipped with stainless exhaust",
    leftImage: "/images/generated/bike-superbike-cutout.png",
    leftAlt: "Sport Superbike facing right",
    rightImage: "/images/generated/bike-gt650-cutout.png",
    rightAlt: "Royal Enfield Continental GT 650 facing right",
  },
  {
    id: "superbike-hero",
    ghostWord: "SUPERBIKE",
    centerImage: "/images/generated/bike-superbike-cutout.png",
    centerAlt: "Matte carbon Superbike equipped with titanium exhaust",
    leftImage: "/images/generated/bike-gt650-cutout.png",
    leftAlt: "Royal Enfield Continental GT 650 facing right",
    rightImage: "/images/generated/bike-bullet-cutout.png",
    rightAlt: "Royal Enfield Bullet facing right",
  },
] as const;

export function HeroShowcase() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const { isPlaying, energy, phase, toggleIgnition } = useIgnitionAudio();
  const { showToast } = useToast();

  const activeSlide = BIKE_HERO_SLIDES[slideIdx];
  const isRevving = isPlaying && (phase === "revving" || energy > 0.42);
  const arcTicks = 25;
  const activeArcTicks = isPlaying
    ? Math.max(4, Math.round((0.25 + energy * 0.75) * arcTicks))
    : 13;

  const goNext = useCallback(() => {
    setSlideIdx((prev) => (prev + 1) % BIKE_HERO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setSlideIdx(
      (prev) => (prev - 1 + BIKE_HERO_SLIDES.length) % BIKE_HERO_SLIDES.length
    );
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 3.5).toFixed(2)),
      ry: Number((nx * 5.5).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="showcase"
      aria-label="SS Motocorp Hero Showcase"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#0a0a0b]"
    >
      <h1 className="sr-only">
        SS Motocorp Performance Exhaust Systems and Touring Hardware
      </h1>

      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
          if (Math.abs(dx) > 48) {
            if (dx < 0) goNext();
            else goPrev();
          }
          touchStartX.current = null;
        }}
        className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between pb-8 pt-7 sm:pb-12 sm:pt-10 select-none"
        style={{ perspective: "1400px" }}
      >
        {/* Full-Bleed Volt-Yellow Volcanic Terrain Land */}
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/generated/volt-volcanic-land.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0b] via-[#0a0a0b]/15 to-[#0a0a0b]" />
          <div
            className="absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: isPlaying ? 0.55 + energy * 0.45 : 0.42,
              background:
                "radial-gradient(ellipse 52% 44% at 50% 42%, rgba(229,242,0,0.2) 0%, rgba(229,242,0,0.06) 44%, transparent 74%)",
            }}
          />
          <StageBackdropCanvas energy={energy} active={isPlaying} />
        </div>

        {/* Upper Highlights Row: 8 Engineering Points with Kubai Line Icons */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-start justify-between gap-4 px-5 sm:px-10 lg:px-16">
          <div className="flex items-start gap-4 sm:gap-5">
            <div
              className="flex flex-col items-center gap-2.5 pt-1"
              aria-label="Motorcycle showcase slides"
            >
              {BIKE_HERO_SLIDES.map((slide, idx) => {
                const active = idx === slideIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Show ${slide.ghostWord}`}
                    aria-current={active ? "true" : undefined}
                    className="cursor-pointer p-0.5"
                  >
                    <span
                      className={cn(
                        "block rounded-full transition-all duration-300",
                        active
                          ? "h-2 w-2 bg-[#e5f200] shadow-[0_0_10px_rgba(229,242,0,0.85)]"
                          : "h-1.5 w-1.5 bg-white/30 hover:bg-white/70"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <ul className="grid grid-cols-1 gap-1.5 text-xs font-medium text-[#f4f4ef]/85 sm:gap-2">
              {HERO_LEFT_POINTS.map((pt) => (
                <li key={pt.label} className="flex items-center gap-2">
                  <PointIcon type={pt.icon} />
                  <span>{pt.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="grid grid-cols-1 gap-1.5 text-right text-xs font-medium text-[#f4f4ef]/85 sm:gap-2">
            {HERO_RIGHT_POINTS.map((pt) => (
              <li key={pt.label} className="flex items-center justify-end gap-2">
                <span>{pt.label}</span>
                <PointIcon type={pt.icon} />
              </li>
            ))}
          </ul>
        </div>

        {/* Center Stage: Smaller Space Grotesk Backdrop Wordmark + 3 Same-Facing Bikes */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-center justify-center px-4 sm:px-10 lg:px-16">
          {/* Sleeker, Smaller Backdrop Font Behind Bikes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[39%] -translate-y-1/2 text-center transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${tilt.ry * -2}px, calc(-50% + ${tilt.rx * 1.4}px), 0)`,
            }}
          >
            <span className="font-backdrop block bg-gradient-to-b from-[#f1ff4d] via-[#e5f200] to-[#3a3f00]/15 bg-clip-text text-[clamp(3.6rem,2.2rem+9.5vw,11rem)] font-bold uppercase leading-[0.88] tracking-[0.06em] text-transparent opacity-90 whitespace-nowrap drop-shadow-[0_0_38px_rgba(229,242,0,0.2)]">
              {activeSlide.ghostWord}
            </span>
          </div>

          <div className="relative flex w-full items-end justify-center pt-6">
            {/* Left Flanking Motorcycle (All facing same front-right 3/4 direction) */}
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Inspect ${activeSlide.leftAlt}`}
              className="hidden md:block absolute left-2 lg:left-6 bottom-[10%] z-10 w-[29%] max-w-[380px] opacity-65 transition-all duration-500 hover:opacity-95 hover:scale-[1.03] cursor-pointer"
            >
              <div className="relative aspect-[3/2] w-full">
                <Image
                  src={activeSlide.leftImage}
                  alt={activeSlide.leftAlt}
                  fill
                  sizes="380px"
                  className="object-contain brightness-[0.48] contrast-125 drop-shadow-[0_24px_26px_rgba(0,0,0,0.95)]"
                />
              </div>
            </button>

            {/* Right Flanking Motorcycle (All facing same front-right 3/4 direction) */}
            <button
              type="button"
              onClick={goNext}
              aria-label={`Inspect ${activeSlide.rightAlt}`}
              className="hidden md:block absolute right-2 lg:right-6 bottom-[10%] z-10 w-[29%] max-w-[380px] opacity-65 transition-all duration-500 hover:opacity-95 hover:scale-[1.03] cursor-pointer"
            >
              <div className="relative aspect-[3/2] w-full">
                <Image
                  src={activeSlide.rightImage}
                  alt={activeSlide.rightAlt}
                  fill
                  sizes="380px"
                  className="object-contain brightness-[0.48] contrast-125 drop-shadow-[0_24px_26px_rgba(0,0,0,0.95)]"
                />
              </div>
            </button>

            {/* Center Hero Motorcycle Entrance */}
            <div
              key={activeSlide.id}
              className={cn(
                "relative z-20 w-full max-w-[690px] aspect-[3/2] transition-transform duration-300 ease-out",
                isPlaying && "animate-engine-idle"
              )}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              <div className="relative mx-auto h-full w-full animate-bike-entrance">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-[14%] bottom-[5%] h-8 rounded-[100%] bg-black/85 blur-xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[24%] top-[24%] h-28 w-28 rounded-full transition-opacity duration-200"
                  style={{
                    opacity: isPlaying ? 0.5 + energy * 0.5 : 0.22,
                    background:
                      "radial-gradient(circle, rgba(255,255,245,0.8) 0%, rgba(229,242,0,0.3) 42%, transparent 72%)",
                    filter: "blur(10px)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[17%] bottom-[21%] h-24 w-32 rounded-full transition-opacity duration-150"
                  style={{
                    opacity: isRevving ? 0.92 : isPlaying ? 0.42 : 0,
                    background:
                      "radial-gradient(circle, rgba(229,242,0,0.52) 0%, rgba(91,75,255,0.35) 45%, transparent 74%)",
                    filter: "blur(14px)",
                  }}
                />
                <Image
                  src={activeSlide.centerImage}
                  alt={activeSlide.centerAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 96vw, 690px"
                  className="object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.92)]"
                />
              </div>
            </div>
          </div>

          <span className="sr-only" aria-live="polite">
            Showing {activeSlide.ghostWord}
          </span>
        </div>

        {/* Bottom Anchor Bar */}
        <div className="relative z-20 mx-auto mt-2 flex w-full max-w-[1440px] flex-col items-center justify-between gap-6 px-5 sm:px-10 lg:px-16 md:flex-row md:items-end">
          <button
            type="button"
            onClick={toggleIgnition}
            aria-label={isPlaying ? "Stop GT 650 exhaust sound" : "Play GT 650 exhaust sound"}
            className="group flex flex-col items-center gap-2 cursor-pointer"
          >
            <span
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-200",
                isPlaying
                  ? "border-[#e5f200] bg-[#e5f200] text-[#0a0a0b] shadow-[0_0_24px_rgba(229,242,0,0.45)]"
                  : "border-white/25 bg-white/[0.04] text-[#f4f4ef] group-hover:border-[#e5f200] group-hover:text-[#e5f200]"
              )}
            >
              {isPlaying ? (
                <Pause className="h-5 w-5" trigger="none" />
              ) : (
                <Play className="h-5 w-5" trigger="none" />
              )}
            </span>
            <span className="text-xs tracking-wide text-[#a3a3a8] group-hover:text-[#f4f4ef]">
              {isPlaying ? "Kill Sound" : "GT 650 Sound"}
            </span>
          </button>

          <div className="relative flex items-end gap-8 sm:gap-14">
            <div className="flex flex-col items-center text-center">
              <span className="font-display text-3xl sm:text-4xl font-bold uppercase leading-none text-[#e5f200]">
                304 SS
              </span>
              <span className="mt-1.5 text-xs text-[#a3a3a8]">
                Stn Steel Body
              </span>
            </div>

            <div className="relative flex flex-col items-center px-3 pt-6 text-center">
              <svg
                viewBox="0 0 180 96"
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 left-1/2 h-24 w-44 -translate-x-1/2 overflow-visible"
              >
                {Array.from({ length: arcTicks }).map((_, i) => {
                  const angleDeg = -180 + (i / (arcTicks - 1)) * 180;
                  const rad = (angleDeg * Math.PI) / 180;
                  const r = 74;
                  const cx = 90;
                  const cy = 84;
                  const x = Number((cx + r * Math.cos(rad)).toFixed(2));
                  const y = Number((cy + r * Math.sin(rad)).toFixed(2));
                  const lit = i < activeArcTicks;
                  return (
                    <circle
                      key={i}
                      cx={x}
                      cy={y}
                      r={lit ? 1.8 : 1.3}
                      fill={lit ? "#e5f200" : "rgba(255,255,255,0.22)"}
                    />
                  );
                })}
              </svg>
              <span className="font-display text-3xl sm:text-4xl font-bold uppercase leading-none text-[#e5f200]">
                {HERO_EXHAUST_SYSTEMS.length}
              </span>
              <span className="mt-1.5 text-xs text-[#a3a3a8]">
                Signature Systems
              </span>
            </div>

            <div className="flex flex-col items-center text-center">
              <span className="font-display text-3xl sm:text-4xl font-bold uppercase leading-none text-[#e5f200]">
                5+ BHP*
              </span>
              <span className="mt-1.5 text-xs text-[#a3a3a8]">
                Full System Gain
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              showToast("High impact concept design crafted by Webnoia for SS Motocorp.")
            }
            className="group inline-flex h-12 sm:h-13 items-center gap-2 rounded-full bg-[#e5f200] px-8 text-sm font-semibold text-[#0a0a0b] shadow-[0_0_28px_rgba(229,242,0,0.28)] transition-all hover:bg-[#f1ff4d] hover:scale-[1.02] cursor-pointer"
          >
            <span>Explore</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" trigger="none" />
          </button>
        </div>
      </div>
    </section>
  );
}
