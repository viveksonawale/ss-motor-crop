"use client";

import {
  ArrowUpRight,
  Camera,
  Mail,
  PlayCircle,
  Users,
} from "kubai-icons-react/line";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { TextAnimate } from "@/components/ui/text-animate";
import { useToast } from "@/components/ui/ToastProvider";

const SOCIAL_LINKS = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/ssmotocorp/",
    external: true,
    icon: "instagram" as const,
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/ssmotocorp",
    external: true,
    icon: "facebook" as const,
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/results?search_query=ssmotocorp",
    external: true,
    icon: "youtube" as const,
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:info.ssmotocorp@gmail.com",
    external: false,
    icon: "email" as const,
  },
];

function SocialIcon({
  name,
}: {
  name: "instagram" | "facebook" | "youtube" | "email";
}) {
  const cls = "h-4 w-4 shrink-0 text-[#e5f200]";
  switch (name) {
    case "instagram":
      return <Camera className={cls} trigger="none" />;
    case "facebook":
      return <Users className={cls} trigger="none" />;
    case "youtube":
      return <PlayCircle className={cls} trigger="none" />;
    default:
      return <Mail className={cls} trigger="none" />;
  }
}

export function LoopContactCta() {
  const { showToast } = useToast();

  return (
    <section
      aria-label="Connect with SS Motocorp"
      className="relative overflow-x-clip bg-[#0a0a0b] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-16">
        <BlurFade inView delay={0.04} duration={0.45} direction="up">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#141417] via-[#121214] to-[#17171b] px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12 shadow-[0_28px_72px_rgba(6,6,9,0.72)] ring-1 ring-white/[0.08]">
            <BorderBeam
              size={180}
              duration={11}
              borderWidth={1.5}
              colorFrom="#e5f200"
              colorTo="#b5bf00"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 46% 90% at 92% 50%, rgba(229,242,0,0.12) 0%, rgba(229,242,0,0.03) 48%, rgba(229,242,0,0) 78%)",
              }}
            />

            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              {/* Left Copy */}
              <div className="max-w-lg">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-black uppercase leading-[0.95] tracking-[-0.025em] text-[#f4f4ef]">
                  <TextAnimate
                    as="span"
                    by="word"
                    animation="blurInUp"
                    once
                    duration={0.45}
                    className="inline"
                  >
                    Ride With
                  </TextAnimate>{" "}
                  <span className="text-[#e5f200]">
                    <TextAnimate
                      as="span"
                      by="word"
                      animation="blurInUp"
                      once
                      delay={0.12}
                      duration={0.45}
                      className="inline"
                    >
                      SS Motocorp
                    </TextAnimate>
                  </span>
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#a3a3a8]">
                  Follow daily builds, exhaust sound checks, and new drops from Mumbai.
                </p>
              </div>

              {/* Right Social Pills + Primary CTA Button (zero form) */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 lg:justify-end">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="inline-flex h-11 shrink-0 whitespace-nowrap items-center gap-2 rounded-full bg-[#0a0a0b]/85 px-4 text-xs sm:text-sm font-semibold text-[#f4f4ef] ring-1 ring-white/[0.12] transition-all duration-200 hover:bg-[#1a1a1d] hover:ring-[#e5f200]/60 hover:text-[#e5f200]"
                  >
                    <SocialIcon name={item.icon} />
                    <span>{item.label}</span>
                  </a>
                ))}

                <button
                  type="button"
                  onClick={() =>
                    showToast("Connect directly with SS Motocorp or build a site with Webnoia.")
                  }
                  className="btn-primary-volt h-11 px-6 text-xs sm:text-sm uppercase tracking-[0.06em]"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" trigger="none" />
                </button>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
