import { ToastProvider } from "@/components/ui/ToastProvider";
import { IgnitionAudioProvider } from "@/components/providers/IgnitionAudioProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroShowcase } from "@/components/hero/HeroShowcase";
import { UspMarquee } from "@/components/sections/UspMarquee";
import { AnatomySection } from "@/components/sections/AnatomySection";
import { SixThingsSection } from "@/components/sections/SixThingsSection";
import { SoundLabSection } from "@/components/sections/SoundLabSection";
import { TouringSection } from "@/components/sections/TouringSection";
import { DealerAndInstaSection } from "@/components/sections/DealerAndInstaSection";

export default function Home() {
  return (
    <ToastProvider>
      <IgnitionAudioProvider>
        <div className="flex min-h-screen flex-col bg-[#0a0a0b] text-[#f4f4ef]">
          <Header />
          <main className="flex-1">
            <HeroShowcase />
            <UspMarquee />
            <div id="shop">
              <AnatomySection />
              <SixThingsSection />
              <SoundLabSection />
              <TouringSection />
            </div>
            <div id="contact">
              <DealerAndInstaSection />
            </div>
          </main>
          <Footer />
        </div>
      </IgnitionAudioProvider>
    </ToastProvider>
  );
}
