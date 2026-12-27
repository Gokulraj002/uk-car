import { Manrope, Barlow_Condensed } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { QuoteBar } from "@/components/quote/QuoteBar";
import { QuoteProvider } from "@/components/quote/QuoteProvider";
import { Notice } from "@/components/ui/Notice";
import { Reveal } from "@/components/ui/Reveal";
import { LiveProvider } from "@/lib/live";
import { site } from "@/config/site";
import "./globals.css";

const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Barlow_Condensed({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-display", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url || "http://localhost:3000"),
  title: "Mobile Car Detailing Hertfordshire & Essex | Detail Circuit",
  applicationName: site.name,
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport = { themeColor: "#0b0b0c", colorScheme: "light" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={`${body.variable} ${display.variable}`} data-scroll-behavior="smooth">
      <body>
        <LiveProvider><QuoteProvider>
          <a href="#main" className="skip">Skip to content</a>
          <Header />
          <main id="main"><Notice />{children}</main>
          <Footer />
          <QuoteBar />
          <Reveal />
        </QuoteProvider></LiveProvider>
      </body>
    </html>
  );
}
