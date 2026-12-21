import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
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
      <h2 className="font-display text-[var(--fs-h2)] font-black uppercase leading-[0.95] tracking-[-0.02em] text-[#f4f4ef]">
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
