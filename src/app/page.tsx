import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "@/lib/pageMetadata";
import "./homepage.css";
import "./film.css";
import "@/components/homepage/landing/landing.css";
import HomeNav from "@/components/homepage/HomeNav";
import PrismHero from "@/components/homepage/landing/PrismHero";
import ProductStory from "@/components/homepage/landing/ProductStory";
import ValueSection from "@/components/homepage/landing/ValueSection";
import FounderSection from "@/components/homepage/FounderSection";
import HomeFaq from "@/components/homepage/landing/HomeFaq";
import ClosingInvite from "@/components/homepage/landing/ClosingInvite";
import Footer from "@/components/Footer";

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
      description: "Xsee is a cloud attack validation platform.",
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
  title: "Xsee | Cloud Attack Validation Platform",
  description:
    "Xsee is a cloud attack validation platform. Understand connected exposures, validate attack paths with evidence, and make confident remediation decisions.",
  path: "/",
});

export default function Home() {
  return (
    <div className="hp-page lp-root min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HomeNav initialDark />
      <main className="hp-page-main mx-auto w-full max-w-[100vw]">
        <PrismHero />
        <ProductStory />
        <ValueSection />
        <FounderSection />
        <HomeFaq />
        <ClosingInvite />
        <div className="hp-film-credits" data-nav-tone="dark">
          <Footer />
        </div>
      </main>
    </div>
  );
}
