import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font", display: "swap" });

const title = "Mobile Car Detailing Hertfordshire & Essex | Detail Circuit";
const description =
  "Mobile car detailing, ceramic coating and paint enhancement across Hertfordshire and Essex. Clear guide prices from £44. Build your quote online.";
const image = { url: "/images/og.jpg", width: 1200, height: 630, alt: "Detail Circuit automotive detailing" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
  openGraph: { type: "website", locale: "en_GB", siteName: site.name, url: "/", title, description, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport: Viewport = { themeColor: "#050d1d", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={archivo.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
