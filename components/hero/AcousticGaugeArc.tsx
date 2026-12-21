"use client";

import { Play, Pause } from "kubai-icons-react/line";
import { useIgnitionAudio, type EnginePhase } from "@/components/providers/IgnitionAudioProvider";
import { cn } from "@/lib/utils";

const PHASE_COPY: Record<EnginePhase, string> = {
  standby: "Acoustic Engine Ready",
  cranking: "Starter Crank Engaged",
  idle: "650 Twin Idle Rumble",
  revving: "Throttle Blip Live",
  shutdown: "Ignition Kill",
};

export function AcousticGaugeArc() {
  const { isPlaying, energy, phase, currentTime, duration, toggleIgnition } =
    useIgnitionAudio();

  const totalTicks = 29;
  const activeTicks = isPlaying
    ? Math.max(3, Math.round((0.18 + energy * 0.82) * totalTicks))
    : 0;

  return (
    <div className="relative flex flex-col items-center">
      {/* Semicircular Tachometer Arc inspired by Ref 3 */}
      <div className="relative flex h-28 w-64 items-end justify-center sm:h-32 sm:w-72">
        <svg
          viewBox="0 0 240 128"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          {Array.from({ length: totalTicks }).map((_, i) => {
            const angleDeg = -180 + (i / (totalTicks - 1)) * 180;
            const rad = (angleDeg * Math.PI) / 180;
            const rOuter = 104;
            const rInner = i % 4 === 0 ? 91 : 96;
            const cx = 120;
            const cy = 114;
            const x1 = Number((cx + rInner * Math.cos(rad)).toFixed(2));
            const y1 = Number((cy + rInner * Math.sin(rad)).toFixed(2));
            const x2 = Number((cx + rOuter * Math.cos(rad)).toFixed(2));
            const y2 = Number((cy + rOuter * Math.sin(rad)).toFixed(2));
            const lit = i < activeTicks;
            const isRedline = i >= totalTicks - 6;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={
                  lit
                    ? isRedline
                      ? "#e5f200"
                      : "#f4f4ef"
                    : "rgba(255,255,255,0.16)"
                }
                strokeWidth={i % 4 === 0 ? 2.4 : 1.5}
                strokeLinecap="round"
                className="transition-colors duration-75"
              />
            );
          })}
        </svg>

        <button
          type="button"
          onClick={toggleIgnition}
          className={cn(
            "group relative z-10 mb-2 inline-flex items-center gap-3 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] transition-all duration-200 cursor-pointer",
            isPlaying
              ? "border-[#e5f200] bg-[#e5f200] text-[#0a0a0b] shadow-[0_0_28px_rgba(229,242,0,0.45)]"
              : "border-white/20 bg-[#121214]/90 text-[#f4f4ef] hover:border-[#e5f200] hover:text-[#e5f200]"
          )}
        >
          <span
            className={cn(
              "inline-flex h-6 w-6 items-center justify-center rounded-full",
              isPlaying ? "bg-[#0a0a0b] text-[#e5f200]" : "bg-[#e5f200] text-[#0a0a0b]"
            )}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </span>
          <span>{isPlaying ? "Kill Engine" : "Ignite Engine"}</span>
        </button>
      </div>

      <div className="flex items-center gap-3 font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#a3a3a8]">
        <span
          className={cn(
            "inline-block h-1.5 w-1.5 rounded-full transition-colors",
            isPlaying ? "bg-[#e5f200] animate-pulse" : "bg-white/25"
          )}
        />
        <span>{PHASE_COPY[phase]}</span>
        <span className="text-white/40">
          {currentTime.toFixed(1)}s / {duration.toFixed(1)}s
        </span>
      </div>
    </div>
  );
}
