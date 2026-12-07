import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Instrument_Serif } from "next/font/google";
import "./globals.css";
import "./xsee-elite.css";
import "./legal-pages.css";
import "./polish-v2-foundation.css";
import "./site-signature.css";
import "./site-light.css";
import "@/components/signal/signal-site.css";
import ChatWidget from "@/components/ChatWidget";
import { ClarityInit } from "@/components/ClarityInit";
import { PostHogProvider } from "@/components/PostHogProvider";
import ScrollAnimator from "@/components/ScrollAnimator";
import { ScrollReveal } from "@/components/ScrollReveal";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Pinch-zoom must stay available on mobile (WCAG 1.4.4) — do not cap maximumScale.
  maximumScale: 5,
  userScalable: true,
  themeColor: "#FAFBFC",
};

const fontVariables = `${GeistSans.variable} ${GeistMono.variable}`;

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400"],
  variable: "--font-v2-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.xsee.io"),
  verification: {
    google: "pXNBoP04Acdko2NmE4Ks-ssGEPFuPCubz79TPxjMW8Q",
  },
  title: "Xsee | AWS Attack-Path Assessment",
  description:
    "Small team. Bigger security impact. Connect AWS exposures, inspect the evidence and gaps, and focus your next fix. Xsee reassesses the path after your team changes it.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/logo-symbol-only.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Xsee | AWS Attack-Path Assessment",
    description:
      "AWS attack-path assessment. Read-only access, evidence labeled observed, simulated or untested, and reassessment after your team makes a change.",
    url: "https://www.xsee.io",
    siteName: "Xsee",
    images: [
      {
        url: "/og",
        width: 1200,
        height: 630,
        alt: "Xsee — Trust Nothing. Prove Everything.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Xsee | AWS Attack-Path Assessment",
    description:
      "Explore a sample AWS attack path: connected context, clear priorities, your team's change, then reassessment.",
    images: ["/og"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontVariables} ${instrumentSerif.variable} font-sans antialiased bg-[var(--bg-base)]`}
      suppressHydrationWarning
    >
      <body
        className={`${fontVariables} font-sans antialiased bg-[var(--bg-base)] text-[var(--text-primary)]`}
        suppressHydrationWarning
      >
        <ScrollReveal />
        <PostHogProvider>{children}</PostHogProvider>
        <ScrollAnimator />
        <ChatWidget />
        <ClarityInit />
      </body>
    </html>
  );
}
