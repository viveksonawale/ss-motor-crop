"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Mail } from "kubai-icons-react/line";

const ANNOUNCEMENTS = [
  {
    id: "intl",
    text: "International orders shipped worldwide via direct inquiry",
    actionLabel: "info.ssmotocorp@gmail.com",
    href: "mailto:info.ssmotocorp@gmail.com",
  },
  {
    id: "emi",
    text: "Zero cost EMI with no card needed & card EMI options available",
    actionLabel: "Explore Systems",
    href: "#showcase",
  },
  {
    id: "shipping",
    text: "Free shipping within Mainland India* on all exhaust orders",
    actionLabel: "Check Fitment",
    href: "#fitment",
  },
];

export function AnnouncementBar() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5200);
    return () => clearInterval(id);
  }, [paused]);

  const current = ANNOUNCEMENTS[idx];

  return (
    <div
      className="relative z-30 border-b border-black/15 bg-[#e5f200] text-[#0a0a0b]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-4 sm:px-8">
        <button
          type="button"
          onClick={() =>
            setIdx((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
          }
          aria-label="Previous announcement"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#0a0a0b]/70 transition-colors hover:bg-black/10 hover:text-[#0a0a0b] cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" trigger="none" />
        </button>

        <div className="flex items-center gap-2.5 overflow-hidden text-center text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em]">
          <span className="truncate">{current.text}</span>
          <a
            href={current.href}
            className="inline-flex shrink-0 items-center gap-1 underline decoration-[#0a0a0b]/45 underline-offset-4 hover:decoration-[#0a0a0b]"
          >
            {current.id === "intl" && <Mail className="h-3 w-3" trigger="none" />}
            {current.actionLabel}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
          aria-label="Next announcement"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#0a0a0b]/70 transition-colors hover:bg-black/10 hover:text-[#0a0a0b] cursor-pointer"
        >
          <ChevronRight className="h-3.5 w-3.5" trigger="none" />
        </button>
      </div>
    </div>
  );
}
