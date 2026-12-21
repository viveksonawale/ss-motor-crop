"use client";

import Image from "next/image";
import { Pause, Play, Volume } from "kubai-icons-react/line";
import { SOUND_CHAPTERS } from "@/data/usps";
import { useIgnitionAudio } from "@/components/providers/IgnitionAudioProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function SoundLabSection() {
  const {
    isPlaying,
    currentTime,
    duration,
    bins,
    energy,
    toggleIgnition,
    seekAndPlay,
  } = useIgnitionAudio();

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="sound"
      className="border-b border-white/[0.08] bg-[#0a0a0b] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <SectionHeading
          index="03"
          eyebrow="Acoustic Lab"
          title="Distinctive Sound Note"
          subtitle="Real 48 kHz studio recording of the Continental GT 650 twin exhaust. Jump directly to the starter crank, warm idle, or throttle blips."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Visual Build Card */}
          <div className="relative overflow-hidden rounded-[6px] border border-white/[0.09] bg-[#121214] lg:col-span-5">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/exhaustOnly/20261108_071652.avif"
                alt="Custom Continental GT 650 build with heat tinted performance exhaust"
                fill
                sizes="(max-width: 1024px) 95vw, 520px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-transparent to-black/30"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-150"
                style={{
                  opacity: isPlaying ? 0.25 + energy * 0.5 : 0,
                  background:
                    "radial-gradient(circle at 30% 72%, rgba(229,242,0,0.28), transparent 55%)",
                }}
              />
            </div>
            <div className="flex items-center justify-between px-5 py-4">
              <div>
                <span className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#e5f200]">
                  Real Recording
                </span>
                <p className="mt-0.5 text-sm font-semibold text-[#f4f4ef]">
                  Continental GT 650 Exhaust Run
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0a0a0b] px-3 py-1 font-mono-tabular text-[11px] text-[#a3a3a8]">
                <Volume className="h-3.5 w-3.5 text-[#e5f200]" trigger="none" />
                48 kHz WAV
              </span>
            </div>
          </div>

          {/* Right Live Spectrum & Chapters */}
          <div className="flex flex-col justify-between gap-6 rounded-[6px] border border-white/[0.09] bg-[#121214] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={toggleIgnition}
                className={cn(
                  "inline-flex items-center gap-3 rounded-[4px] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] transition-all cursor-pointer",
                  isPlaying
                    ? "bg-[#e5f200] text-[#0a0a0b]"
                    : "border border-[#e5f200]/60 bg-[#e5f200]/10 text-[#e5f200] hover:bg-[#e5f200] hover:text-[#0a0a0b]"
                )}
              >
                {isPlaying ? <Pause className="h-4 w-4" trigger="none" /> : <Play className="h-4 w-4" trigger="none" />}
                <span>{isPlaying ? "Pause Recording" : "Play Full Sound Run"}</span>
              </button>

              <div className="font-mono-tabular text-xs text-[#a3a3a8]">
                <span className="text-[#f4f4ef]">{currentTime.toFixed(1)}s</span>
                {" / "}
                <span>{duration.toFixed(1)}s</span>
              </div>
            </div>

            {/* Live 24-Bar FFT Spectrum */}
            <div
              aria-label="Live audio spectrum analyzer"
              className="flex h-36 sm:h-44 items-end gap-1.5 sm:gap-2 rounded-[4px] border border-white/[0.07] bg-[#0a0a0b] p-4"
            >
              {bins.map((val, i) => {
                const idleResting = 0.08 + ((i * 7) % 5) * 0.03;
                const heightPct = isPlaying
                  ? Math.max(8, Math.round(val * 100))
                  : Math.round(idleResting * 100);
                return (
                  <div
                    key={i}
                    className="flex-1 rounded-t-[2px] transition-all duration-75"
                    style={{
                      height: `${heightPct}%`,
                      backgroundColor:
                        isPlaying && val > 0.55
                          ? "#e5f200"
                          : isPlaying
                            ? "rgba(244, 244, 239, 0.72)"
                            : "rgba(255, 255, 255, 0.14)",
                    }}
                  />
                );
              })}
            </div>

            {/* Progress Bar */}
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-[#e5f200] transition-all duration-100"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Interactive Sound Chapters */}
            <div>
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#a3a3a8]">
                Jump To Chapter
              </span>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {SOUND_CHAPTERS.map((chap, idx) => {
                  const nextTime = SOUND_CHAPTERS[idx + 1]?.timeSec ?? duration;
                  const active =
                    isPlaying &&
                    currentTime >= chap.timeSec &&
                    currentTime < nextTime;
                  return (
                    <button
                      key={chap.id}
                      type="button"
                      onClick={() => seekAndPlay(chap.timeSec)}
                      className={cn(
                        "flex flex-col items-start rounded-[4px] border p-3 text-left transition-colors cursor-pointer",
                        active
                          ? "border-[#e5f200] bg-[#e5f200]/12 text-[#f4f4ef]"
                          : "border-white/10 bg-[#0a0a0b] text-[#a3a3a8] hover:border-white/30 hover:text-[#f4f4ef]"
                      )}
                    >
                      <span className="font-mono-tabular text-[10px] text-[#e5f200]">
                        {chap.timeSec.toFixed(0)}s
                      </span>
                      <span className="mt-1 text-xs font-bold uppercase tracking-wide text-[#f4f4ef]">
                        {chap.label}
                      </span>
                      <span className="mt-0.5 text-[11px] text-[#a3a3a8]">
                        {chap.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
