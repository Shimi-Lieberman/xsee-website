import type { Metadata } from "next";
import { pageMetadata } from "@/lib/pageMetadata";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "../homepage.css";
import HomeNav from "@/components/homepage/HomeNav";
import SignalMotif from "@/components/signal/SignalMotif";
import Footer from "@/components/Footer";
import SignalBridge from "@/components/SignalBridge";
import { DEMO_HREF, SALES_EMAIL } from "@/lib/navigation";

export const metadata: Metadata = pageMetadata({
  title: "About Xsee | AWS Attack-Path Assessment",
  description:
    "Xsee is an early-stage cloud security company founded by Shimi Lieberman, building AWS attack-path assessment for lean security teams.",
  path: "/about",
});

const mail = (subject: string) => `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}`;

const CONTACTS = [
  {
    title: "Enterprise evaluation",
    copy: "Book a walkthrough or discuss a focused pilot in your AWS environment.",
    href: DEMO_HREF,
    action: "Book a walkthrough",
  },
  {
    title: "Investment conversations",
    copy: "For investor inquiries, email the Xsee team directly.",
    href: mail("Investment conversation"),
    action: SALES_EMAIL,
  },
  {
    title: "Joining the team",
    copy: "We don't list open roles on this site. If you'd like to work with us, send a short note.",
    href: mail("Joining the Xsee team"),
    action: SALES_EMAIL,
  },
  {
    title: "Security disclosures",
    copy: "Report a vulnerability or request security documentation.",
    href: "mailto:security@xsee.io",
    action: "security@xsee.io",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="hp-page sg-site sg-about min-h-screen">
      <HomeNav />
      <main className="hp-page-main xsee-about-page mx-auto w-full max-w-[100vw]">
        <section className="xsee-journey-section" aria-labelledby="about-title">
          <div className="hp-container sg-about-hero">
            <div className="xsee-section-heading">
              <p className="hp-eyebrow">About <span className="brand-name">Xsee</span></p>
              <h1 id="about-title" className="xsee-about-title">
                AWS attack-path assessment for lean security teams.
              </h1>
              <p>
                Xsee shows which AWS attack paths connect, what evidence supports each one, and where the gaps are. Your team picks the next fix and applies it; Xsee reassesses the path afterward.
              </p>
              <p>
                Founded by Shimi Lieberman, Xsee is built for lean security teams that need clear priorities backed by visible evidence.
              </p>
            </div>
            <SignalMotif variant="about" />
            <ul className="xsee-about-facts">
              <li>Read-only AWS access for assessment</li>
              <li>No agents or code deployment in your environment</li>
              <li>Remediation decisions stay with your team</li>
            </ul>
          </div>
        </section>

        <SignalBridge quiet />
        <section className="xsee-journey-section xsee-about-contact" aria-labelledby="about-contact-title">
          <div className="hp-container">
            <div className="xsee-section-heading">
              <p className="hp-eyebrow">Contact</p>
              <h2 id="about-contact-title">Talk with the Xsee team.</h2>
            </div>
            <ul className="xsee-contact-grid">
              {CONTACTS.map((c) => (
                <li key={c.title} className="xsee-contact-card">
                  <h3>{c.title}</h3>
                  <p>{c.copy}</p>
                  <Link href={c.href} className="xsee-text-link">
                    {c.action} <ArrowRight size={15} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Footer />
      </main>
    </div>
  );
}
