import React, { type ComponentPropsWithoutRef, type CSSProperties } from "react"

import { cn } from "@/lib/utils"

export interface ShimmerButtonProps extends ComponentPropsWithoutRef<"button"> {
  /** The color of the shimmer. */
  shimmerColor?: string
  /** The size of the shimmer. */
  shimmerSize?: string
  /** The border radius of the button. */
  borderRadius?: string
  /** The duration of the spark animation. */
  shimmerDuration?: string
  /** The background of the button. */
  background?: string
  /** The class name of the button. */
  className?: string
  /** The children of the button. */
  children?: React.ReactNode
}

export const ShimmerButton = React.forwardRef<
  HTMLButtonElement,
  ShimmerButtonProps
>(
  (
    {
      shimmerColor = "#f1ff4d",
      shimmerSize = "0.05em",
      shimmerDuration = "3s",
      borderRadius = "999px",
      background = "#e5f200",
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        style={
          {
            "--spread": "90deg",
            "--shimmer-color": shimmerColor,
            "--radius": borderRadius,
            "--speed": shimmerDuration,
            "--cut": shimmerSize,
            "--bg": background,
          } as CSSProperties
        }
        className={cn(
          "group relative z-0 flex shrink-0 cursor-pointer items-center justify-center overflow-hidden [border-radius:var(--radius)] border border-[#a6b000] px-6 py-3 whitespace-nowrap text-[#0a0a0b] [background:var(--bg)]",
          "transform-gpu transition-transform duration-300 ease-in-out active:scale-[0.985]",
          className
        )}
        ref={ref}
        {...props}
      >
        {/* spark container */}
        <div
          className={cn(
            "-z-30 blur-[2px] motion-reduce:hidden",
            "@container-[size] absolute inset-0 overflow-visible"
          )}
        >
          {/* spark */}
          <div className="animate-shimmer-slide absolute inset-0 aspect-[1] h-[100cqh] rounded-full [mask:none]">
            {/* spark before */}
            <div className="animate-spin-around absolute -inset-full w-auto [translate:0_0] rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
          </div>
        </div>
        {children}

        {/* Highlight */}
        <div
          className={cn(
            "absolute inset-0 size-full",

            "[border-radius:var(--radius)] px-4 py-1.5 text-sm font-medium shadow-[inset_0_1px_rgba(255,255,255,0.58),0_4px_10px_-2px_rgba(229,242,0,0.36)]",

            // transition
            "transform-gpu transition-all duration-300 ease-in-out",

            // on hover
            "group-hover:shadow-[inset_0_1px_rgba(255,255,255,0.72),0_6px_14px_-2px_rgba(229,242,0,0.48)]",

            // on click
            "group-active:shadow-[inset_0_1px_2px_rgba(10,10,11,0.28)]"
          )}
        />

        {/* backdrop */}
        <div
          className={cn(
            "absolute inset-(--cut) -z-20 [border-radius:var(--radius)] [background:var(--bg)]"
          )}
        />
      </button>
    )
  }
)

ShimmerButton.displayName = "ShimmerButton"
