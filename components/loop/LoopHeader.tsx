"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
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
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { useToast } from "@/components/ui/ToastProvider";

const NAV_LINKS = [
  { id: "showcase", label: "Home", href: "#showcase" },
  { id: "shop", label: "Shop", href: "#shop" },
  { id: "why-ss-motocorp", label: "Why Us", href: "#why-ss-motocorp" },
  { id: "contact", label: "Contact Us", href: "#contact" },
] as const;

function BrandLogo() {
  return (
    <a
      href="#showcase"
      className="inline-flex shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-[#e5f200] focus-visible:outline-offset-4"
      aria-label="SS Motocorp Home"
    >
      <Image
        src="/images/ss-motocorp-logo.png"
        alt="SS Motocorp Performance Bred"
        width={254}
        height={67}
        priority
        className="h-8 w-auto object-contain sm:h-11 lg:h-12"
      />
    </a>
  );
}

export function LoopHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("showcase");
  const [scrolled, setScrolled] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const y = window.scrollY + 260;
      const sections = ["contact", "why-ss-motocorp", "shop", "showcase"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) {
          setActiveNav(id);
          return;
        }
      }
      setActiveNav("showcase");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <ScrollProgress className="z-50 h-[2px] bg-linear-to-r from-[#b5bf00] via-[#e5f200] to-[#f1ff4d] shadow-[0_0_12px_rgba(229,242,0,0.65)]" />

      <header className="pointer-events-none fixed inset-x-0 top-3 sm:top-4 z-40 px-3 sm:px-8">
        <div
          className={`pointer-events-auto mx-auto flex h-14 sm:h-18 lg:h-20 max-w-[1400px] items-center justify-between gap-3 rounded-full px-4 sm:px-8 lg:px-9 backdrop-blur-xl transition-all duration-300 ${
            scrolled
              ? "bg-[#0a0a0b]/92 shadow-[0_20px_52px_rgba(6,6,9,0.82)] ring-1 ring-white/[0.14]"
              : "bg-[#0a0a0b]/76 shadow-[0_14px_38px_rgba(6,6,9,0.6)] ring-1 ring-white/[0.09]"
          }`}
        >
          <BrandLogo />

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.03] p-1"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveNav(item.id)}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-[15px] tracking-wide transition-colors ${
                    isActive
                      ? "font-semibold text-[#0a0a0b]"
                      : "font-medium text-[#a3a3a8] hover:text-[#f4f4ef]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="loop-nav-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#e5f200] shadow-[0_0_20px_rgba(229,242,0,0.28)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <Button
              onPress={() =>
                showToast("Full store search lives on ssmotocorp.com. Concept by Webnoia.")
              }
              aria-label="Search store"
              className="hidden sm:inline-flex h-11 w-11 shrink-0 whitespace-nowrap items-center justify-center rounded-full bg-white/[0.06] text-[#f4f4ef]/85 transition-colors hover:bg-white/[0.12] hover:text-[#e5f200] cursor-pointer"
            >
              <Search className="h-5 w-5" trigger="none" />
            </Button>

            <Button
              onPress={() =>
                showToast("Cart & zero cost EMI checkout live on ssmotocorp.com. Concept by Webnoia.")
              }
              aria-label="Shopping cart"
              className="hidden sm:inline-flex h-11 w-11 shrink-0 whitespace-nowrap items-center justify-center rounded-full bg-white/[0.06] text-[#f4f4ef]/85 transition-colors hover:bg-white/[0.12] hover:text-[#e5f200] cursor-pointer"
            >
              <ShoppingBag className="h-5 w-5 text-[#e5f200]" trigger="none" />
            </Button>

            <Button
              onPress={() =>
                showToast("Customer login & full store live on ssmotocorp.com. Concept by Webnoia.")
              }
              className="btn-primary-volt hidden md:inline-flex h-11 px-6 text-sm uppercase tracking-[0.08em]"
            >
              <User className="h-4 w-4 shrink-0" trigger="none" />
              <span>Login</span>
            </Button>

            <Button
              onPress={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex lg:hidden h-10 w-10 sm:h-11 sm:w-11 shrink-0 whitespace-nowrap items-center justify-center rounded-full bg-white/[0.06] text-[#f4f4ef] transition-colors hover:bg-white/[0.12] cursor-pointer"
            >
              <Menu className="h-5 w-5" trigger="none" />
            </Button>
          </div>
        </div>

        <ModalOverlay
          isOpen={menuOpen}
          onOpenChange={setMenuOpen}
          isDismissable
          className="fixed inset-0 z-50 bg-[#0a0a0b]/84 backdrop-blur-md animate-in fade-in duration-200"
        >
          <Modal className="h-full w-full max-w-[86vw] sm:max-w-sm overflow-y-auto rounded-r-2xl bg-[#0a0a0b] p-5 sm:p-6 shadow-[0_24px_72px_rgba(6,6,9,0.88)] animate-in slide-in-from-left duration-300">
            <Dialog aria-label="Mobile Navigation" className="flex min-h-full flex-col justify-between gap-6">
              {({ close }) => (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <BrandLogo />
                    <Button
                      onPress={close}
                      aria-label="Close navigation menu"
                      className="inline-flex h-10 w-10 shrink-0 whitespace-nowrap items-center justify-center rounded-full bg-white/[0.06] text-[#f4f4ef] transition-colors hover:bg-white/[0.12] cursor-pointer"
                    >
                      <CircleX className="h-5 w-5" trigger="none" />
                    </Button>
                  </div>

                  <nav className="my-auto flex flex-col gap-1.5 py-4">
                    {NAV_LINKS.map((item, idx) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={close}
                        className="group flex items-baseline justify-between rounded-2xl px-3 py-3 transition-colors hover:bg-[#121214]"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono-tabular text-xs text-[#e5f200]">
                            0{idx + 1}
                          </span>
                          <span className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#f4f4ef] transition-colors group-hover:text-[#e5f200]">
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight className="h-5 w-5 shrink-0 text-[#a3a3a8] group-hover:text-[#e5f200]" trigger="none" />
                      </a>
                    ))}

                    <div className="mt-4 grid grid-cols-2 gap-2.5 sm:hidden">
                      <Button
                        onPress={() => {
                          close();
                          showToast("Full store search lives on ssmotocorp.com. Concept by Webnoia.");
                        }}
                        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white/[0.06] px-4 text-xs font-bold uppercase tracking-wider text-[#f4f4ef] cursor-pointer"
                      >
                        <Search className="h-4 w-4 shrink-0" trigger="none" />
                        <span>Search</span>
                      </Button>
                      <Button
                        onPress={() => {
                          close();
                          showToast("Cart & zero cost EMI checkout live on ssmotocorp.com. Concept by Webnoia.");
                        }}
                        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white/[0.06] px-4 text-xs font-bold uppercase tracking-wider text-[#f4f4ef] cursor-pointer"
                      >
                        <ShoppingBag className="h-4 w-4 shrink-0 text-[#e5f200]" trigger="none" />
                        <span>Cart</span>
                      </Button>
                    </div>

                    <Button
                      onPress={() => {
                        close();
                        showToast("Customer login & full store live on ssmotocorp.com. Concept by Webnoia.");
                      }}
                      className="btn-primary-volt mt-3 inline-flex h-12 px-6 text-sm uppercase tracking-[0.08em]"
                    >
                      <User className="h-4 w-4 shrink-0" trigger="none" />
                      <span>Login</span>
                    </Button>
                  </nav>

                  <div className="pt-4 text-xs text-[#a3a3a8]">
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
    </>
  );
}
