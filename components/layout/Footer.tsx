"use client";

import Image from "next/image";
import { useToast } from "@/components/ui/ToastProvider";

const POLICY_LINKS = [
  "Warranty Policy",
  "Shipping Information",
  "Returns & Exchanges",
  "EMI Options",
  "Dealer Locator",
];

const PAYMENT_BADGES = [
  "Visa",
  "Mastercard",
  "Maestro",
  "RuPay",
  "Amex",
  "Zero Cost EMI",
];

export function Footer() {
  const { showToast } = useToast();

  return (
    <footer className="bg-[#0a0a0b] py-14 text-sm text-[#a3a3a8]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-10 border-b border-white/[0.08] pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src="/images/ss-motocorp-logo.png"
              alt="SS Motocorp Performance Bred"
              width={254}
              height={67}
              className="h-10 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm leading-relaxed">
              Designing and manufacturing performance motorcycle exhaust systems,
              silencers, and touring hardware in Vakola, Mumbai.
            </p>
            <p className="mt-4 font-mono-tabular text-xs text-[#f4f4ef]">
              International orders:{" "}
              <a
                href="mailto:info.ssmotocorp@gmail.com"
                className="text-[#e5f200] hover:underline"
              >
                info.ssmotocorp@gmail.com
              </a>
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#f4f4ef]">
              Policies &amp; Support
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {POLICY_LINKS.map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => showToast(`${label} lives on ssmotocorp.com`)}
                    className="text-left transition-colors hover:text-[#e5f200] cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#f4f4ef]">
              Accepted Payments
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {PAYMENT_BADGES.map((method) => (
                <span
                  key={method}
                  className="rounded-[4px] border border-white/12 bg-[#121214] px-2.5 py-1.5 font-mono-tabular text-[11px] uppercase tracking-wider text-[#f4f4ef]"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>SS Motocorp. All rights reserved. *Terms apply to warranty and power gain claims.</p>
          <p className="font-mono-tabular text-[#a3a3a8]">
            Concept redesign demo for ssmotocorp.com
          </p>
        </div>
      </div>
    </footer>
  );
}
