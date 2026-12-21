"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import {
  Button,
  Dialog,
  Modal,
  ModalOverlay,
} from "react-aria-components";
import {
  ArrowUpRight,
  CircleX,
  Globe,
  Mail,
  MessageCircle,
  Sparkles,
} from "kubai-icons-react/line";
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

export function ToastProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [contextNote, setContextNote] = useState<string | null>(null);

  const showToast = useCallback((note?: string) => {
    setContextNote(note ?? null);
    setIsOpen(true);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <ModalOverlay
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        isDismissable
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-in fade-in duration-200"
      >
        <Modal className="w-full max-w-lg outline-none animate-in zoom-in-95 fade-in duration-200">
          <Dialog aria-label="Contact Webnoia" className="outline-none">
            {({ close }) => (
              <GlowCard
                glowColor="jade"
                customSize
                className="w-full text-[#f4f4ef]"
              >
                <div className="relative z-10 flex flex-col gap-5">
                  {/* Top Bar: Webnoia Official SVG + Close */}
                  <div className="flex items-center justify-between gap-4 border-b border-emerald-400/20 pb-4">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="https://webnoia.com/logos/webnoia.svg"
                        alt="Webnoia"
                        className="h-7 w-auto object-contain"
                      />
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                        <Sparkles className="h-3 w-3" trigger="none" />
                        Concept Demo
                      </span>
                    </div>

                    <Button
                      onPress={close}
                      aria-label="Close Webnoia popup"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#a3a3a8] transition-colors hover:border-emerald-400 hover:text-emerald-300 cursor-pointer"
                    >
                      <CircleX className="h-4 w-4" trigger="none" />
                    </Button>
                  </div>

                  {/* Concept Copy */}
                  <div className="font-sans">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f4f4ef]">
                      Want This Website For Your Brand
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#a3a3a8]">
                      This high impact concept redesign for SS Motocorp was crafted by{" "}
                      <span className="font-semibold text-emerald-300">Webnoia</span>{" "}
                      (Mumbai &amp; Navi Mumbai), a modern web design and software
                      agency building fast, conversion focused digital flagships.
                    </p>
                    {contextNote && (
                      <p className="mt-2 rounded-[4px] border border-emerald-400/20 bg-emerald-950/30 px-3 py-1.5 font-mono-tabular text-[11px] text-emerald-200">
                        {contextNote}
                      </p>
                    )}
                  </div>

                  {/* Direct Contact Channels */}
                  <div className="grid grid-cols-1 gap-2.5">
                    <a
                      href="https://wa.me/919975558544?text=Hi%20Webnoia%2C%20I%20saw%20the%20SS%20Motocorp%20concept%20design%20and%20want%20to%20build%20a%20website."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-[8px] border border-emerald-400/25 bg-black/40 px-4 py-3 transition-colors hover:border-emerald-400 hover:bg-emerald-950/40"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                          <MessageCircle className="h-4 w-4" trigger="none" />
                        </span>
                        <div>
                          <span className="block font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-emerald-300">
                            WhatsApp Direct
                          </span>
                          <span className="text-sm font-semibold text-[#f4f4ef]">
                            +91 9975558544
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#a3a3a8] group-hover:text-emerald-300" trigger="none" />
                    </a>

                    <a
                      href="mailto:webnoiaofficial@gmail.com?subject=Website%20Concept%20Inquiry%20(SS%20Motocorp)"
                      className="group flex items-center justify-between rounded-[8px] border border-white/12 bg-black/35 px-4 py-3 transition-colors hover:border-emerald-400 hover:bg-emerald-950/30"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] text-emerald-300">
                          <Mail className="h-4 w-4" trigger="none" />
                        </span>
                        <div>
                          <span className="block font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#a3a3a8]">
                            Email
                          </span>
                          <span className="text-sm font-semibold text-[#f4f4ef]">
                            webnoiaofficial@gmail.com
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#a3a3a8] group-hover:text-emerald-300" trigger="none" />
                    </a>

                    <a
                      href="https://webnoia.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-[8px] border border-white/12 bg-black/35 px-4 py-3 transition-colors hover:border-emerald-400 hover:bg-emerald-950/30"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] text-emerald-300">
                          <Globe className="h-4 w-4" trigger="none" />
                        </span>
                        <div>
                          <span className="block font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#a3a3a8]">
                            Agency Portfolio
                          </span>
                          <span className="text-sm font-semibold text-[#f4f4ef]">
                            https://webnoia.com/
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#a3a3a8] group-hover:text-emerald-300" trigger="none" />
                    </a>
                  </div>

                  {/* Primary Jade CTA */}
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <a
                      href="https://wa.me/919975558544"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-emerald-400 px-5 text-xs font-bold uppercase tracking-[0.1em] text-[#05140e] transition-colors hover:bg-emerald-300"
                    >
                      <span>Contact Webnoia</span>
                      <ArrowUpRight className="h-4 w-4" trigger="none" />
                    </a>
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
