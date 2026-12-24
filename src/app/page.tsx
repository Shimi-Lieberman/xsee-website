import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "@/lib/pageMetadata";
import "./homepage.css";
import "./film.css";
import "@/components/homepage/landing/landing.css";
import HomeNav from "@/components/homepage/HomeNav";
import PrismHero from "@/components/homepage/landing/PrismHero";
import EvidenceLab from "@/components/signal/EvidenceLab";
import ValueSection from "@/components/homepage/landing/ValueSection";
import FounderSection from "@/components/homepage/FounderSection";
import HomeFaq from "@/components/homepage/landing/HomeFaq";
import ClosingInvite from "@/components/homepage/landing/ClosingInvite";
import Footer from "@/components/Footer";
import SignalBridge from "@/components/SignalBridge";
import JourneyNav from "@/components/journey/JourneyNav";
import "@/components/journey/journey-polish.css";

import "@/components/signal/signal-preview.css";

const HOME_STOPS = [
  { label: "Connect", target: "experience" },
  { label: "Inspect", target: "product-story" },
  { label: "Decide", target: "value" },
  { label: "Reassess", target: "reassess" },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Xsee",
      url: SITE_URL,
      logo: `${SITE_URL}/icon-512.png`,
      slogan: "Trust Nothing. Prove Everything.",
      description: "Xsee is an AWS attack-path assessment for lean security teams.",
      sameAs: [
        "https://www.linkedin.com/company/xsee-cybersecurity/",
        "https://www.youtube.com/@xseecybersecurity",
      ],
      founder: { "@id": `${SITE_URL}/#founder` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: "Shimi Lieberman",
      jobTitle: "Founder",
      worksFor: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Xsee",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export const metadata: Metadata = pageMetadata({
  title: "Xsee | AWS Attack-Path Assessment",
  description:
    "Small team. Bigger security impact. Connect AWS exposures, inspect the evidence and gaps, and focus your next fix. Your team makes the change; Xsee reassesses the path.",
  path: "/",
});

export default function Home() {
  return (
    <div className="hp-page lp-root sg-site sw-preview min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HomeNav />
      <JourneyNav
        stops={HOME_STOPS}
        showAfter="experience"
        hideAt="journey-close"
      />
      <main className="hp-page-main mx-auto w-full max-w-[100vw]">
        <PrismHero />
        <SignalBridge focus={0} aperture />
        <EvidenceLab />
        <SignalBridge steps={["Decide", "Reassess"]} focus={1} aperture />
        <ValueSection />
        <SignalBridge quiet />
        <FounderSection />
        <HomeFaq />
        <ClosingInvite />
        <Footer />
      </main>
    </div>
  );
}
