"use client";

import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "kubai-icons-react/line";
import { useToast } from "@/components/ui/ToastProvider";

const QUICK_LINKS = [
  { label: "Home", href: "#showcase" },
  { label: "Shop", href: "#shop" },
  { label: "Lifetime Warranty*", note: "On 304 SS Exhaust Body" },
  { label: "Zero Cost EMI", note: "No Card & Card EMI Options" },
  { label: "Become a Dealer", note: "Pan India Partner Network" },
] as const;

export function Footer() {
  const { showToast } = useToast();

  return (
    <footer className="overflow-hidden border-t border-white/[0.08] bg-[#0a0a0b] pt-14 text-sm text-[#a3a3a8]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: SS Motocorp Logo, Address, Email & Quick Links */}
          <div className="flex flex-col items-start gap-5 lg:col-span-6">
            <Image
              src="/images/ss-motocorp-logo.png"
              alt="SS Motocorp Performance Bred"
              width={254}
              height={67}
              className="h-9 w-auto object-contain"
            />

            <div className="flex flex-col gap-2 text-sm text-[#f4f4ef]/85">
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

            <nav aria-label="Footer quick links" className="flex flex-wrap gap-2.5 pt-1">
              {QUICK_LINKS.map((item) =>
                "href" in item ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="rounded-full border border-white/12 bg-[#121214] px-4 py-1.5 text-xs font-medium text-[#f4f4ef]/85 transition-colors hover:border-[#e5f200] hover:text-[#e5f200]"
                  >
                    {item.label}
                  </a>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => showToast(`${item.label}. ${item.note}`)}
                    className="rounded-full border border-white/12 bg-[#121214] px-4 py-1.5 text-xs font-medium text-[#f4f4ef]/85 transition-colors hover:border-[#e5f200] hover:text-[#e5f200] cursor-pointer"
                  >
                    {item.label}
                  </button>
                )
              )}
            </nav>
          </div>

          {/* Right: Made by Webnoia Card with Big Logo */}
          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <div className="w-full max-w-md rounded-2xl border border-emerald-400/25 bg-[#121214] p-6 sm:p-7">
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                Made By
              </span>

              <div className="mt-3 flex items-center justify-between gap-4">
                <a
                  href="https://webnoia.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Webnoia"
                  className="inline-flex items-center gap-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://webnoia.com/logos/webnoia.svg"
                    alt="Webnoia"
                    className="h-10 sm:h-12 w-auto object-contain"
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
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#e5f200] px-4 text-xs font-bold uppercase tracking-wide text-[#0a0a0b] transition-colors hover:bg-[#f1ff4d] cursor-pointer"
                >
                  <span>Hire Us</span>
                  <ArrowUpRight className="h-3.5 w-3.5" trigger="none" />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-4 text-xs text-[#a3a3a8]">
                <a
                  href="https://wa.me/919975558544"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#f4f4ef]/85 transition-colors hover:text-emerald-300"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-400" trigger="none" />
                  <span>+91 9975558544</span>
                </a>
                <a
                  href="mailto:webnoiaofficial@gmail.com"
                  className="inline-flex items-center gap-1.5 text-[#f4f4ef]/85 transition-colors hover:text-emerald-300"
                >
                  <Mail className="h-3.5 w-3.5 text-emerald-400" trigger="none" />
                  <span>webnoiaofficial@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col gap-2 border-t border-white/[0.08] pt-5 pb-6 text-xs text-[#a3a3a8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Built by bikers, for bikers. *Terms apply to warranty and power gain claims.
          </p>
          <p className="font-mono-tabular">
            © 2026 SS Motocorp
          </p>
        </div>
      </div>

      {/* Full-Width Single-Line Cropped Wordmark (70% visible, clipped at bottom edge) */}
      <div className="w-full overflow-hidden pt-2">
        <p className="font-display select-none whitespace-nowrap text-center text-[13.2vw] font-black uppercase leading-[0.82] tracking-[-0.03em] text-[#f4f4ef] translate-y-[26%]">
          SS <span className="text-[#e5f200]">MOTOCORP</span>
        </p>
      </div>
    </footer>
  );
}
