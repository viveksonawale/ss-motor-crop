"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CircleX,
  Globe,
  Layers,
  Mail,
  MessageCircle,
  Sparkles,
  Zap,
} from "kubai-icons-react/line";
import { Button, Dialog, Modal, ModalOverlay } from "react-aria-components";
import { cn } from "@/lib/utils";
import { GlowCard } from "@/components/ui/spotlight-card";

interface ToastContextValue {
  showToast: (contextTitle?: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return ctx;
}

const CONTACT_ROWS = [
  {
    id: "whatsapp",
    title: "WhatsApp",
    subtitle: "+91 9975558544",
    href: "https://wa.me/919975558544?text=Hi%20Webnoia%2C%20I%20saw%20the%20SS%20Motocorp%20concept%20design%20and%20want%20to%20build%20a%20website.",
    external: true,
    icon: "whatsapp" as const,
  },
  {
    id: "email",
    title: "Email",
    subtitle: "webnoiaofficial@gmail.com",
    href: "mailto:webnoiaofficial@gmail.com?subject=Website%20Concept%20Inquiry%20(SS%20Motocorp)",
    external: false,
    icon: "email" as const,
  },
  {
    id: "website",
    title: "Website",
    subtitle: "webnoia.com",
    href: "https://webnoia.com/",
    external: true,
    icon: "website" as const,
  },
];

const INFO_ROWS = [
  {
    id: "custom",
    title: "Bespoke UI & Motion",
    subtitle: "Custom brand design, never generic templates",
    icon: "sparkles" as const,
  },
  {
    id: "perf",
    title: "Fast Next.js Builds",
    subtitle: "Mobile first, SEO ready, crisp transitions",
    icon: "zap" as const,
  },
  {
    id: "store",
    title: "Full E Commerce Ready",
    subtitle: "Product catalogs, checkout & lead flows",
    icon: "layers" as const,
  },
];

function RowIcon({
  name,
}: {
  name: "whatsapp" | "email" | "website" | "sparkles" | "zap" | "layers";
}) {
  const cls = "h-4 w-4 text-[#22e58b]";
  switch (name) {
    case "whatsapp":
      return <MessageCircle className={cls} trigger="none" />;
    case "email":
      return <Mail className={cls} trigger="none" />;
    case "website":
      return <Globe className={cls} trigger="none" />;
    case "sparkles":
      return <Sparkles className={cls} trigger="none" />;
    case "zap":
      return <Zap className={cls} trigger="none" />;
    default:
      return <Layers className={cls} trigger="none" />;
  }
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<0 | 1>(0);
  const prefersReducedMotion = useReducedMotion();

  const showToast = useCallback(() => {
    setStep(0);
    setIsOpen(true);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <ModalOverlay
        isOpen={isOpen}
        onOpenChange={(open) => {
          setIsOpen(open);
          if (!open) setStep(0);
        }}
        isDismissable
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0b]/82 p-4 backdrop-blur-md animate-in fade-in duration-200"
      >
        <Modal className="w-full max-w-[390px] sm:max-w-[408px] overflow-hidden rounded-[28px] animate-in zoom-in-95 fade-in duration-200">
          <Dialog aria-label="Contact Webnoia" className="overflow-hidden rounded-[28px]">
            {({ close }) => (
              <GlowCard
                glowColor="jade"
                customSize
                radius={28}
                className="relative w-full overflow-hidden rounded-[28px] bg-[#101211] p-5 sm:p-6 text-[#f4f4ef]"
              >
                {/* Subtle diagonal jade sheen & top dot matrix matching reference */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit]"
                  style={{
                    background:
                      "radial-gradient(ellipse 75% 48% at 24% 0%, rgba(34,229,139,0.2) 0%, rgba(34,229,139,0.05) 45%, rgba(16,18,17,0) 78%), linear-gradient(155deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 42%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-44 opacity-35"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
                    backgroundSize: "10px 10px",
                    maskImage:
                      "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 100%)",
                  }}
                />

                <div className="relative z-10 flex flex-col">
                  {/* Top Bar: Minimal centered step dashes + subtle close button */}
                  <div className="relative flex items-center justify-center pt-1 pb-4 sm:pb-5">
                    <div
                      className="flex items-center gap-1.5"
                      role="group"
                      aria-label="Popup view indicator"
                    >
                      {[0, 1].map((idx) => (
                        <button
                          key={idx}
                          type="button"
                          aria-label={idx === 0 ? "Contact options" : "What Webnoia builds"}
                          aria-pressed={step === idx}
                          onClick={() => setStep(idx as 0 | 1)}
                          className="flex h-5 shrink-0 whitespace-nowrap items-center px-0.5 rounded-full cursor-pointer"
                        >
                          <span
                            className={cn(
                              "block h-[3px] w-7 rounded-full transition-colors duration-200",
                              step === idx
                                ? "bg-[#22e58b] shadow-[0_0_10px_rgba(34,229,139,0.7)]"
                                : "bg-white/[0.18] hover:bg-white/35"
                            )}
                          />
                        </button>
                      ))}
                    </div>

                    <Button
                      onPress={close}
                      aria-label="Close Webnoia popup"
                      className="absolute right-0 top-0 inline-flex h-8 w-8 shrink-0 whitespace-nowrap items-center justify-center rounded-full bg-white/[0.05] text-[#a3a3a8] transition-colors hover:bg-white/[0.12] hover:text-[#f4f4ef] cursor-pointer"
                    >
                      <CircleX className="h-4 w-4" trigger="none" />
                    </Button>
                  </div>

                  {/* Centered Logo Badge */}
                  <div className="mx-auto flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-gradient-to-b from-[#232726] to-[#141716] shadow-[inset_0_1px_rgba(255,255,255,0.16),0_12px_28px_rgba(4,12,8,0.75)] ring-1 ring-white/[0.12]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://webnoia.com/logos/webnoia.svg"
                      alt="Webnoia"
                      className="h-8 sm:h-9 w-auto object-contain"
                    />
                  </div>

                  {/* Animated Single-Panel Content (no scrollbars ever) */}
                  <div className="mt-4 overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      {step === 0 ? (
                        <motion.div
                          key="contact"
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 12 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.2,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <div className="text-center">
                            <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#f4f4ef]">
                              Contact Webnoia
                            </h2>
                            <p className="mx-auto mt-1.5 max-w-[270px] text-[13px] leading-snug text-[#a3a3a8]">
                              Concept demo crafted for SS Motocorp. Reach out to build a site like this.
                            </p>
                          </div>

                          <div className="mt-5 flex flex-col gap-2.5">
                            {CONTACT_ROWS.map((row) => (
                              <a
                                key={row.id}
                                href={row.href}
                                target={row.external ? "_blank" : undefined}
                                rel={row.external ? "noopener noreferrer" : undefined}
                                className="group flex items-center justify-between gap-3 rounded-2xl bg-white/[0.03] px-3 py-2.5 ring-1 ring-white/[0.06] transition-all duration-200 hover:bg-[#13211b]/80 hover:ring-[#22e58b]/40"
                              >
                                <div className="flex min-w-0 items-center gap-3">
                                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#122a1f] ring-1 ring-[#22e58b]/20">
                                    <RowIcon name={row.icon} />
                                  </span>
                                  <div className="min-w-0 text-left">
                                    <span className="block text-sm font-semibold leading-tight text-[#f4f4ef]">
                                      {row.title}
                                    </span>
                                    <span className="mt-0.5 block truncate text-xs text-[#a3a3a8]">
                                      {row.subtitle}
                                    </span>
                                  </div>
                                </div>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-[#a3a3a8] ring-1 ring-white/[0.08] transition-all duration-200 group-hover:bg-[#22e58b] group-hover:text-[#07140e] group-hover:ring-[#22e58b]">
                                  <ArrowRight className="h-3.5 w-3.5" trigger="none" />
                                </span>
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="details"
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.2,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <div className="text-center">
                            <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#f4f4ef]">
                              What Webnoia Builds
                            </h2>
                            <p className="mx-auto mt-1.5 max-w-[270px] text-[13px] leading-snug text-[#a3a3a8]">
                              High craft websites engineered for speed, clarity, and sales.
                            </p>
                          </div>

                          <div className="mt-5 flex flex-col gap-2.5">
                            {INFO_ROWS.map((row) => (
                              <div
                                key={row.id}
                                className="flex items-center gap-3 rounded-2xl bg-white/[0.03] px-3 py-2.5 ring-1 ring-white/[0.06]"
                              >
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#122a1f] ring-1 ring-[#22e58b]/20">
                                  <RowIcon name={row.icon} />
                                </span>
                                <div className="min-w-0 text-left">
                                  <span className="block text-sm font-semibold leading-tight text-[#f4f4ef]">
                                    {row.title}
                                  </span>
                                  <span className="mt-0.5 block text-xs text-[#a3a3a8]">
                                    {row.subtitle}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Bottom Subtle Action Pair matching reference */}
                  <div className="mt-5 flex items-center justify-between gap-3 pt-1">
                    {step === 0 ? (
                      <Button
                        onPress={close}
                        className="inline-flex h-9 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full bg-white/[0.04] px-3.5 text-xs font-medium text-[#a3a3a8] ring-1 ring-white/[0.09] transition-colors hover:bg-white/[0.09] hover:text-[#f4f4ef] cursor-pointer"
                      >
                        <CircleX className="h-3.5 w-3.5" trigger="none" />
                        <span>Close</span>
                      </Button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setStep(0)}
                        className="inline-flex h-9 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full bg-white/[0.04] px-3.5 text-xs font-medium text-[#a3a3a8] ring-1 ring-white/[0.09] transition-colors hover:bg-white/[0.09] hover:text-[#f4f4ef] cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" trigger="none" />
                        <span>Back</span>
                      </button>
                    )}

                    {step === 0 ? (
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex h-9 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full bg-white/[0.04] px-3.5 text-xs font-medium text-[#f4f4ef]/88 ring-1 ring-white/[0.09] transition-colors hover:bg-[#122a1f] hover:text-[#22e58b] hover:ring-[#22e58b]/35 cursor-pointer"
                      >
                        <span>Details</span>
                        <ArrowRight className="h-3.5 w-3.5" trigger="none" />
                      </button>
                    ) : (
                      <a
                        href="https://wa.me/919975558544?text=Hi%20Webnoia%2C%20I%20saw%20the%20SS%20Motocorp%20concept%20design%20and%20want%20to%20build%20a%20website."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full bg-[#22e58b] px-4 text-xs font-bold text-[#07140e] shadow-[0_4px_14px_rgba(34,229,139,0.3)] transition-colors hover:bg-[#49eea0]"
                      >
                        <span>Chat Now</span>
                        <ArrowRight className="h-3.5 w-3.5" trigger="none" />
                      </a>
                    )}
                  </div>
                </div>
              </GlowCard>
            )}
          </Dialog>
        </Modal>
      </ModalOverlay>
    </ToastContext.Provider>
  );
}
