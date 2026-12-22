import { ToastProvider } from "@/components/ui/ToastProvider";
import { IgnitionAudioProvider } from "@/components/providers/IgnitionAudioProvider";
import { LoopHeader } from "@/components/loop/LoopHeader";
import { LoopHeroShowcase } from "@/components/loop/LoopHeroShowcase";
import { LoopHighlightsBand } from "@/components/loop/LoopHighlightsBand";
import { LoopShopSection } from "@/components/loop/LoopShopSection";
import { LoopWhySection } from "@/components/loop/LoopWhySection";
import { LoopContactCta } from "@/components/loop/LoopContactCta";
import { LoopFooter } from "@/components/loop/LoopFooter";

export default function Home() {
  return (
    <ToastProvider>
      <IgnitionAudioProvider>
        <div className="flex min-h-svh flex-col bg-[#0a0a0b] text-[#f4f4ef]">
          <LoopHeader />
          <main className="flex-1 overflow-x-clip">
            <LoopHeroShowcase />
            <LoopHighlightsBand />
            <div id="shop">
              <LoopShopSection />
            </div>
            <LoopWhySection />
            <LoopContactCta />
          </main>
          <div id="contact">
            <LoopFooter />
          </div>
        </div>
      </IgnitionAudioProvider>
    </ToastProvider>
  );
}
