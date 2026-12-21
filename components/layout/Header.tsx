"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Button,
  Dialog,
  Modal,
  ModalOverlay,
} from "react-aria-components";
import {
  ArrowUpRight,
  CircleX,
  Menu,
  ShoppingBag,
} from "kubai-icons-react/line";
import { useToast } from "@/components/ui/ToastProvider";

const NAV_LINKS = [
  { label: "Home", href: "#showcase" },
  { label: "Shop", href: "#shop" },
  { label: "Contact Us", href: "#contact" },
];

function BrandLogo() {
  return (
    <a
      href="#showcase"
      className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-[#e5f200]"
      aria-label="SS Motocorp Home"
    >
      <Image
        src="/images/ss-motocorp-logo.png"
        alt="SS Motocorp Performance Bred"
        width={254}
        height={67}
        priority
        className="h-7 w-auto object-contain sm:h-8"
      />
    </a>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { showToast } = useToast();

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#0a0a0b]/65 backdrop-blur-xl">
      <div className="mx-auto flex h-16 sm:h-20 max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:px-16">
        {/* Left: Brand Logo */}
        <BrandLogo />

        {/* Center: Clean Minimal Links (Home, Shop, Contact Us) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-10"
        >
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={
                idx === 0
                  ? "text-sm font-semibold tracking-wide text-[#f4f4ef] transition-colors hover:text-[#e5f200]"
                  : "text-sm font-medium tracking-wide text-[#a3a3a8] transition-colors hover:text-[#f4f4ef]"
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Visual Bag Indicator + Contact CTA Pill */}
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#a3a3a8] select-none"
          >
            <ShoppingBag className="h-4 w-4 text-[#e5f200]" trigger="none" />
          </span>

          <Button
            onPress={() =>
              showToast("Contact Webnoia to build a flagship experience like this.")
            }
            className="hidden md:inline-flex h-10 items-center rounded-full border border-white/15 bg-white/[0.05] px-5 text-xs font-semibold tracking-wide text-[#f4f4ef] transition-colors hover:border-[#e5f200] hover:text-[#e5f200] cursor-pointer"
          >
            Contact Us
          </Button>

          {/* Mobile Menu Trigger */}
          <Button
            onPress={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#f4f4ef] cursor-pointer"
          >
            <Menu className="h-4 w-4" trigger="none" />
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <ModalOverlay
        isOpen={menuOpen}
        onOpenChange={setMenuOpen}
        isDismissable
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      >
        <Modal className="h-full w-full max-w-sm border-r border-white/10 bg-[#0a0a0b] p-6 shadow-2xl animate-in slide-in-from-left duration-300">
          <Dialog aria-label="Mobile Navigation" className="flex h-full flex-col justify-between outline-none">
            {({ close }) => (
              <>
                <div className="flex items-center justify-between">
                  <BrandLogo />
                  <Button
                    onPress={close}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#f4f4ef] cursor-pointer"
                  >
                    <CircleX className="h-5 w-5" trigger="none" />
                  </Button>
                </div>

                <nav className="my-auto flex flex-col gap-3 py-8">
                  {NAV_LINKS.map((item, idx) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={close}
                      className="group flex items-baseline justify-between border-b border-white/[0.08] py-3 transition-colors hover:border-[#e5f200]/50"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono-tabular text-xs text-[#e5f200]">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-4xl font-black uppercase tracking-tight text-[#f4f4ef] transition-colors group-hover:text-[#e5f200]">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-[#a3a3a8] group-hover:text-[#e5f200]" trigger="none" />
                    </a>
                  ))}
                </nav>

                <div className="border-t border-white/[0.08] pt-5 text-xs text-[#a3a3a8]">
                  <p className="font-semibold uppercase tracking-[0.12em] text-[#f4f4ef]">
                    Vakola, Mumbai
                  </p>
                  <a
                    href="mailto:info.ssmotocorp@gmail.com"
                    className="mt-1 block font-mono-tabular text-[#e5f200]"
                  >
                    info.ssmotocorp@gmail.com
                  </a>
                </div>
              </>
            )}
          </Dialog>
        </Modal>
      </ModalOverlay>
    </header>
  );
}
