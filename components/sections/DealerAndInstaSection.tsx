"use client";

import Image from "next/image";
import { ArrowUpRight } from "kubai-icons-react/line";
import { ActionButton } from "@/components/ui/ActionButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useToast } from "@/components/ui/ToastProvider";

const GALLERY_FRAMES = [
  {
    src: "/images/exhaustOnly/20261108_071652.avif",
    alt: "Custom Continental GT 650 exhaust fitment",
    label: "GT 650 Custom",
  },
  {
    src: "/images/generated/titan-2x2-cutout.png",
    alt: "Titan Series Full Titanium 2x2 exhaust headers",
    label: "Titan 2x2 Headers",
  },
  {
    src: "/images/generated/fatcans-2x2-clean.png",
    alt: "Fat Cans 304 stainless steel megaphone pair",
    label: "Fat Cans Pair",
  },
  {
    src: "/images/generated/scrambler-2x2-cutout.png",
    alt: "Limited Edition Scrambler high mount 2x2 exhaust",
    label: "Scrambler High Mount",
  },
  {
    src: "/images/generated/slipon-black-clean.png",
    alt: "Matte black finish slip on silencers",
    label: "Black Finish Cans",
  },
  {
    src: "/images/generated/bike-superbike-cutout.png",
    alt: "Superbike performance exhaust fitment",
    label: "Superbike Build",
  },
];

export function DealerAndInstaSection() {
  const { showToast } = useToast();

  return (
    <>
      {/* Pan-India Dealer Band */}
      <section className="border-b border-white/[0.08] bg-[#0a0a0b] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="relative overflow-hidden rounded-2xl border border-[#e5f200]/30 bg-gradient-to-br from-[#1a1a1d] via-[#121214] to-[#0a0a0b] p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#e5f200]">
                  Dealer Network
                </span>
                <h2 className="mt-3 font-display text-[var(--fs-h2)] font-black uppercase leading-[0.9] text-[#f4f4ef]">
                  Stock SS Motocorp in Your Garage
                </h2>
                <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#a3a3a8]">
                  Retailers and custom workshops across Bengaluru, Chennai, Goa,
                  Hyderabad, Indore, and Mumbai trust SS Motocorp for 304 SS
                  craftsmanship and fitment support.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
                <ActionButton
                  variant="volt"
                  onPress={() =>
                    showToast("Dealer inquiry portal lives on ssmotocorp.com")
                  }
                >
                  <span>Become a Dealer</span>
                  <ArrowUpRight className="h-4 w-4" trigger="none" />
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio & Community Strip */}
      <section className="border-b border-white/[0.08] bg-[#121214] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              index="06"
              eyebrow="Community"
              title="From The Vakola Pit"
              subtitle="Follow @ssmotocorp for fresh builds, exhaust sound checks, and new fitments."
            />
            <a
              href="https://www.instagram.com/ssmotocorp/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 px-5 py-2.5 font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[#e5f200] transition-colors hover:border-[#e5f200] hover:bg-[#e5f200] hover:text-[#0a0a0b]"
            >
              <span>@ssmotocorp</span>
              <ArrowUpRight className="h-4 w-4" trigger="none" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {GALLERY_FRAMES.map((frame) => (
              <a
                key={frame.label}
                href="https://www.instagram.com/ssmotocorp/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0a0a0b]"
              >
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  fill
                  sizes="(max-width: 768px) 45vw, 220px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[#f4f4ef] group-hover:text-[#e5f200]">
                  {frame.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
