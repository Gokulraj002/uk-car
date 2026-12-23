import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { QuoteBar } from "@/components/quote/QuoteBar";
import { QuoteProvider } from "@/components/quote/QuoteProvider";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/config/site";
import "./globals.css";

const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });
const display = Barlow_Condensed({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Mobile Car Detailing Hertfordshire & Essex | Detail Circuit",
  applicationName: site.name,
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={`${body.variable} ${display.variable}`} data-scroll-behavior="smooth">
      <body>
        <QuoteProvider>
          <a href="#main" className="skip">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <QuoteBar />
          <Reveal />
        </QuoteProvider>
      </body>
    </html>
  );
}
