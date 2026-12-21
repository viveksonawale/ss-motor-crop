import { ToastProvider } from "@/components/ui/ToastProvider";
import { IgnitionAudioProvider } from "@/components/providers/IgnitionAudioProvider";
import { Header } from "@/components/layout/Header";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { HeroShowcase } from "@/components/hero/HeroShowcase";
import { InterceptorCatalogSection } from "@/components/sections/InterceptorCatalogSection";
import { WhySsMotocorpSection } from "@/components/sections/WhySsMotocorpSection";

export default function Home() {
  return (
    <ToastProvider>
      <IgnitionAudioProvider>
        <div className="flex min-h-screen flex-col bg-[#0a0a0b] text-[#f4f4ef]">
          <Header />
          <main className="flex-1">
            <HeroShowcase />
            <AnnouncementBar />
            <div id="shop">
              <InterceptorCatalogSection />
            </div>
            <WhySsMotocorpSection />
          </main>
          <div id="contact">
            <Footer />
          </div>
        </div>
      </IgnitionAudioProvider>
    </ToastProvider>
  );
}
