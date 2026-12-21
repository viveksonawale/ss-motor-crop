"use client";

import type { ReactNode } from "react";
import { Button as AriaButton, type ButtonProps } from "react-aria-components";
import { cn } from "@/lib/utils";

interface ActionButtonProps extends Omit<ButtonProps, "children"> {
  variant?: "volt" | "ghost" | "text";
  size?: "md" | "lg";
  className?: string;
  children: ReactNode;
}

export function ActionButton({
  variant = "volt",
  size = "lg",
  className,
  children,
  ...props
}: ActionButtonProps) {
  return (
    <AriaButton
      {...props}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden font-semibold uppercase tracking-[0.08em] transition-all duration-200 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[#e5f200] focus-visible:outline-offset-2 disabled:opacity-40 disabled:cursor-not-allowed",
        size === "lg" ? "h-14 px-7 text-sm" : "h-11 px-5 text-xs",
        variant === "volt" &&
          "rounded-[4px] bg-[#e5f200] text-[#0a0a0b] hover:bg-[#f1ff4d] active:scale-[0.98]",
        variant === "ghost" &&
          "rounded-[4px] border border-white/20 bg-white/[0.03] text-[#f4f4ef] hover:border-[#e5f200] hover:text-[#e5f200] active:scale-[0.98]",
        variant === "text" &&
          "rounded-[4px] px-2 text-[#f4f4ef] hover:text-[#e5f200]",
        className
      )}
    >
      {variant === "volt" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-500 group-hover:translate-x-full"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </AriaButton>
  );
}
