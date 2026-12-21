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
  Search,
  ShoppingBag,
  User,
} from "kubai-icons-react/line";
import { useToast } from "@/components/ui/ToastProvider";

const NAV_LINKS = [
  { label: "Home", href: "#showcase" },
  { label: "Shop", href: "#shop" },
  { label: "Why Us", href: "#why-ss-motocorp" },
  { label: "Contact Us", href: "#contact" },
];

function BrandLogo() {
  return (
    <a
      href="#showcase"
      className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-[#e5f200]"
      aria-label="SS Motocorp Home"
    >
      <Image
        src="/images/ss-motocorp-logo.png"
        alt="SS Motocorp Performance Bred"
        width={254}
        height={67}
        priority
        className="h-10 w-auto object-contain sm:h-12"
      />
    </a>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { showToast } = useToast();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 px-4 sm:px-8">
      <div className="pointer-events-auto mx-auto flex h-18 sm:h-20 max-w-[1400px] items-center justify-between rounded-full border border-white/[0.14] bg-[#0a0a0b]/80 px-5 sm:px-9 shadow-[0_18px_48px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        {/* Left: Larger Brand Logo */}
        <BrandLogo />

        {/* Center: Middle Options */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-10"
        >
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={
                idx === 0
                  ? "relative py-1 text-base font-semibold tracking-wide text-[#f4f4ef] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-[#e5f200]"
                  : "py-1 text-base font-medium tracking-wide text-[#a3a3a8] transition-colors hover:text-[#f4f4ef]"
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Search + Shopping Cart + Login Button */}
        <div className="flex items-center gap-3">
          <Button
            onPress={() =>
              showToast("Full store search lives on ssmotocorp.com. Concept by Webnoia.")
            }
            aria-label="Search store"
            className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#f4f4ef]/80 transition-colors hover:border-[#e5f200] hover:text-[#e5f200] cursor-pointer"
          >
            <Search className="h-5 w-5" trigger="none" />
          </Button>

          <Button
            onPress={() =>
              showToast("Cart & zero cost EMI checkout live on ssmotocorp.com. Concept by Webnoia.")
            }
            aria-label="Shopping cart"
            className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#f4f4ef]/80 transition-colors hover:border-[#e5f200] hover:text-[#e5f200] cursor-pointer"
          >
            <ShoppingBag className="h-5 w-5 text-[#e5f200]" trigger="none" />
          </Button>

          <Button
            onPress={() =>
              showToast("Customer login & full store live on ssmotocorp.com. Concept by Webnoia.")
            }
            className="hidden md:inline-flex h-11 items-center gap-2 rounded-full bg-[#e5f200] px-6 text-sm font-bold uppercase tracking-[0.08em] text-[#0a0a0b] shadow-[0_0_24px_rgba(229,242,0,0.22)] transition-all hover:bg-[#f1ff4d] hover:scale-[1.02] cursor-pointer"
          >
            <User className="h-4 w-4" trigger="none" />
            <span>Login</span>
          </Button>

          {/* Mobile Menu Trigger */}
          <Button
            onPress={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#f4f4ef] cursor-pointer"
          >
            <Menu className="h-5 w-5" trigger="none" />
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
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#f4f4ef] cursor-pointer"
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
                        <span className="font-display text-3xl font-black uppercase tracking-tight text-[#f4f4ef] transition-colors group-hover:text-[#e5f200]">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-[#a3a3a8] group-hover:text-[#e5f200]" trigger="none" />
                    </a>
                  ))}
                  <Button
                    onPress={() => {
                      close();
                      showToast("Customer login & full store live on ssmotocorp.com. Concept by Webnoia.");
                    }}
                    className="mt-4 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#e5f200] px-6 text-sm font-bold uppercase tracking-[0.08em] text-[#0a0a0b] cursor-pointer"
                  >
                    <User className="h-4 w-4" trigger="none" />
                    <span>Login</span>
                  </Button>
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
