import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Montserrat } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ssmotocorp.com"),
  title: "SS Motocorp Performance Exhaust Systems & Touring Gear",
  description:
    "SS Motocorp designs and manufactures premium high performance motorcycle exhaust systems, titanium silencers, and touring accessories in Mumbai, India.",
  keywords: [
    "SS Motocorp",
    "motorcycle exhaust India",
    "Royal Enfield Interceptor 650 exhaust",
    "Continental GT 650 titanium exhaust",
    "KTM Adventure 390 accessories",
    "304 stainless steel exhaust",
    "performance silencers Mumbai",
  ],
  authors: [{ name: "SS Motocorp" }],
  creator: "SS Motocorp",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "SS Motocorp Performance Exhaust Systems & Touring Gear",
    description:
      "Handcrafted titanium and 304 stainless steel motorcycle exhausts and adventure touring hardware built by bikers, for bikers in India.",
    url: "https://ssmotocorp.com",
    siteName: "SS Motocorp",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "SS Motocorp Built To Be Heard Titanium Exhaust Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SS Motocorp Performance Exhaust Systems & Touring Gear",
    description:
      "Handcrafted titanium and 304 stainless steel motorcycle exhausts and adventure touring hardware built in Mumbai, India.",
    images: ["/images/og-preview.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${montserrat.variable} ${inter.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0b] text-[#f4f4ef] selection:bg-[#e5f200] selection:text-[#0a0a0b]">
        <ThemeProvider>
          <MotionProvider>
            <LenisProvider>
              <div className="grain-overlay" aria-hidden="true" />
              {children}
            </LenisProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
