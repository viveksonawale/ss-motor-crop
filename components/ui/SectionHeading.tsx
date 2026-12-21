import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <div className="inline-flex items-center gap-3">
        <span className="font-mono-tabular text-xs font-semibold tracking-[0.16em] text-[#e5f200]">
          {index}
        </span>
        <span className="h-[1px] w-6 bg-[#e5f200]/50" aria-hidden="true" />
        <span className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[#a3a3a8]">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-[var(--fs-h2)] font-black uppercase leading-[0.9] tracking-[0.01em] text-[#f4f4ef]">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-[var(--fs-body)] leading-relaxed text-[#a3a3a8]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
