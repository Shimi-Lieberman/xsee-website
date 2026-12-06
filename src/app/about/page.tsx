import type { Metadata } from "next";
import { pageMetadata } from "@/lib/pageMetadata";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "../homepage.css";
import HomeNav from "@/components/homepage/HomeNav";
import Footer from "@/components/Footer";
import { DEMO_HREF, SALES_EMAIL } from "@/lib/navigation";

export const metadata: Metadata = pageMetadata({
  title: "About Xsee | AWS Cloud Security",
  description:
    "Xsee is an early-stage cloud security company founded by Shimi Lieberman, focused on evidence-led attack-path validation for AWS.",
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
    <div className="hp-page min-h-screen">
      <HomeNav />
      <main className="hp-page-main xsee-about-page mx-auto w-full max-w-[100vw]">
        <section className="xsee-journey-section" aria-labelledby="about-title">
          <div className="hp-container">
            <div className="xsee-section-heading">
              <p className="hp-eyebrow">About <span className="brand-name">Xsee</span></p>
              <h1 id="about-title" className="xsee-about-title">
                Attack-path validation for AWS security teams.
              </h1>
              <p>
                Xsee helps security teams validate whether AWS attack paths are reachable, prioritize what to review,
                and re-check a path after their team applies a change, with evidence they can revisit as the
                environment evolves.
              </p>
              <p>
                Founded by Shimi Lieberman, Xsee is developing an evidence-led approach to AWS attack-path validation,
                helping security teams understand connected exposures and prioritize what to review.
              </p>
            </div>
            <ul className="xsee-about-facts">
              <li>Read-only AWS access for assessment</li>
              <li>No agents or code deployment in your environment</li>
              <li>Remediation decisions stay with your team</li>
            </ul>
          </div>
        </section>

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
