"use client";

import React, { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface GlowCardProps {
  children?: ReactNode;
  className?: string;
  glowColor?: "jade" | "blue" | "purple" | "green" | "red" | "orange";
  size?: "sm" | "md" | "lg";
  width?: string | number;
  height?: string | number;
  radius?: number;
  customSize?: boolean;
}

const glowColorMap = {
  jade: { base: 156, spread: 32 },
  blue: { base: 220, spread: 200 },
  purple: { base: 280, spread: 300 },
  green: { base: 120, spread: 200 },
  red: { base: 0, spread: 200 },
  orange: { base: 30, spread: 200 },
} as const;

const sizeMap = {
  sm: "w-48 h-64",
  md: "w-64 h-80",
  lg: "w-80 h-96",
} as const;

export function GlowCard({
  children,
  className = "",
  glowColor = "jade",
  size = "md",
  width,
  height,
  radius = 16,
  customSize = false,
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncPointer = (e: PointerEvent) => {
      if (!cardRef.current) return;
      const { clientX: x, clientY: y } = e;
      cardRef.current.style.setProperty("--x", x.toFixed(2));
      cardRef.current.style.setProperty(
        "--xp",
        (x / Math.max(1, window.innerWidth)).toFixed(2)
      );
      cardRef.current.style.setProperty("--y", y.toFixed(2));
      cardRef.current.style.setProperty(
        "--yp",
        (y / Math.max(1, window.innerHeight)).toFixed(2)
      );
    };

    document.addEventListener("pointermove", syncPointer);
    return () => document.removeEventListener("pointermove", syncPointer);
  }, []);

  const { base, spread } = glowColorMap[glowColor];

  const inlineStyles: CSSProperties & Record<string, string | number> = {
    "--base": base,
    "--spread": spread,
    "--radius": String(radius),
    "--border": "1.5",
    "--backdrop": "rgba(14, 18, 16, 0.94)",
    "--backup-border": "rgba(34, 229, 139, 0.16)",
    "--size": "240",
    "--outer": "1",
    "--border-size": "calc(var(--border, 2) * 1px)",
    "--spotlight-size": "calc(var(--size, 200) * 1px)",
    "--hue": "calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))",
    "--saturation": "82",
    "--lightness": "56",
    "--bg-spot-opacity": "0.14",
    "--border-spot-opacity": "0.9",
    "--border-light-opacity": "0.55",
    backgroundImage: `radial-gradient(
      var(--spotlight-size) var(--spotlight-size) at
      calc(var(--x, 0) * 1px)
      calc(var(--y, 0) * 1px),
      hsl(var(--hue, 156) calc(var(--saturation, 82) * 1%) calc(var(--lightness, 56) * 1%) / var(--bg-spot-opacity, 0.14)), transparent
    )`,
    backgroundColor: "var(--backdrop, transparent)",
    backgroundSize:
      "calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))",
    backgroundPosition: "50% 50%",
    backgroundAttachment: "fixed",
    border: "var(--border-size) solid var(--backup-border)",
    position: "relative",
    ...(width !== undefined
      ? { width: typeof width === "number" ? `${width}px` : width }
      : {}),
    ...(height !== undefined
      ? { height: typeof height === "number" ? `${height}px` : height }
      : {}),
  };

  return (
    <div
      ref={cardRef}
      data-glow
      style={inlineStyles}
      className={cn(
        !customSize && sizeMap[size],
        !customSize && "aspect-[3/4]",
        "relative rounded-2xl p-6 sm:p-8 shadow-[var(--shadow-jade)] backdrop-blur-xl",
        className
      )}
    >
      <div data-glow aria-hidden="true" />
      {children}
    </div>
  );
}
