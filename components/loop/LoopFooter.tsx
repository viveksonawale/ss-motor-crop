"use client";

import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "kubai-icons-react/line";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { useToast } from "@/components/ui/ToastProvider";

const QUICK_LINKS = [
  { label: "Home", href: "#showcase" },
  { label: "Shop", href: "#shop" },
  { label: "Lifetime Warranty*", note: "On 304 SS Exhaust Body" },
  { label: "Zero Cost EMI", note: "No Card & Card EMI Options" },
  { label: "Become a Dealer", note: "Pan India Partner Network" },
] as const;

export function LoopFooter() {
  const { showToast } = useToast();

  return (
    <footer className="overflow-hidden bg-[#0e0e11] pt-14 sm:pt-16 text-sm text-[#a3a3a8]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-16">
        <BlurFade inView delay={0.04} duration={0.45} direction="up">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: SS Motocorp Logo, Address, Email & Quick Links */}
          <div className="flex flex-col items-start gap-5 lg:col-span-6">
            <Image
              src="/images/ss-motocorp-logo.png"
              alt="SS Motocorp Performance Bred"
              width={254}
              height={67}
              className="h-9 w-auto object-contain"
            />

            <div className="flex flex-col gap-2 text-sm text-[#f4f4ef]/88">
              <p className="inline-flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#e5f200]" trigger="none" />
                <span>Vakola, Mumbai, Maharashtra, India</span>
              </p>
              <a
                href="mailto:info.ssmotocorp@gmail.com"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-[#e5f200]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#e5f200]" trigger="none" />
                <span>info.ssmotocorp@gmail.com</span>
              </a>
            </div>

            <nav aria-label="Footer quick links" className="flex flex-wrap gap-2 pt-1">
              {QUICK_LINKS.map((item) =>
                "href" in item ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="whitespace-nowrap rounded-full bg-[#1a1a1d] px-4 py-1.5 text-xs font-medium text-[#f4f4ef]/88 transition-colors hover:bg-[#232327] hover:text-[#e5f200]"
                  >
                    {item.label}
                  </a>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => showToast(`${item.label}. ${item.note}`)}
                    className="shrink-0 whitespace-nowrap rounded-full bg-[#1a1a1d] px-4 py-1.5 text-xs font-medium text-[#f4f4ef]/88 transition-colors hover:bg-[#232327] hover:text-[#e5f200] cursor-pointer"
                  >
                    {item.label}
                  </button>
                )
              )}
            </nav>
          </div>

          {/* Right: Made by Webnoia Card with subtle Jade BorderBeam */}
          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-[#121214] p-5 sm:p-7 shadow-[var(--shadow-jade)] ring-1 ring-emerald-400/20">
              <BorderBeam
                size={130}
                duration={9}
                borderWidth={1.25}
                colorFrom="#34d399"
                colorTo="#10b981"
              />
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                Made By
              </span>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <a
                  href="https://webnoia.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Webnoia"
                  className="inline-flex items-center gap-2.5 sm:gap-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://webnoia.com/logos/webnoia.svg"
                    alt="Webnoia"
                    className="h-9 sm:h-12 w-auto object-contain"
                  />
                  <span className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#f4f4ef]">
                    Webnoia
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    showToast("Want a flagship website like this? Contact Webnoia.")
                  }
                  className="btn-primary-volt h-10 px-4 text-xs uppercase tracking-wide"
                >
                  <span>Hire Us</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" trigger="none" />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs text-[#a3a3a8]">
                <a
                  href="https://wa.me/919975558544"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#f4f4ef]/85 transition-colors hover:text-emerald-300"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-emerald-400" trigger="none" />
                  <span>+91 9975558544</span>
                </a>
                <a
                  href="mailto:webnoiaofficial@gmail.com"
                  className="inline-flex items-center gap-1.5 break-all sm:break-normal text-[#f4f4ef]/85 transition-colors hover:text-emerald-300"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-emerald-400" trigger="none" />
                  <span>webnoiaofficial@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        </BlurFade>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 sm:mt-12 flex flex-col gap-2 pt-2 pb-6 sm:pb-8 text-xs text-[#a3a3a8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Built by bikers, for bikers. *Terms apply to warranty, weight, and power claims.
          </p>
          <p className="font-mono-tabular">
            © 2026 SS Motocorp
          </p>
        </div>
      </div>

      {/* Full-Width Single-Line Cropped Wordmark (70% visible, clipped at bottom edge) */}
      <div className="w-full overflow-hidden pb-0 pt-1 sm:pt-2">
        <p className="font-display select-none whitespace-nowrap text-center text-[13vw] font-black uppercase leading-[0.82] tracking-[-0.03em] text-[#f4f4ef] translate-y-[30%]">
          SS <span className="text-[#e5f200]">MOTOCORP</span>
        </p>
      </div>
    </footer>
  );
}
