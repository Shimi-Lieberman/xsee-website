import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/pageMetadata";
import "../homepage.css";
import "../product/product.css";
import HomeNav from "@/components/homepage/HomeNav";
import SignalMotif from "@/components/signal/SignalMotif";
import Footer from "@/components/Footer";
import SignalBridge from "@/components/SignalBridge";
import CopyEmailButton from "@/components/CopyEmailButton";

export const metadata: Metadata = pageMetadata({
  title: "Security & Trust | Xsee",
  description:
    "How Xsee assessment access works for AWS: team-controlled, read-only, no workload agents, revocable, and your team controls every change.",
  path: "/security",
});

const PRINCIPLES = [
  { title: "Access your team controls", text: "Your team creates the assessment access and decides its scope." },
  { title: "No workload agents", text: "Nothing is installed on your instances or deployed into your workloads." },
  { title: "Revocable at any time", text: "Remove the access in your AWS account to end Xsee access." },
  { title: "Your team controls changes", text: "Xsee does not make changes in your AWS account. Your team decides and applies any remediation." },
];

export default function SecurityPage() {
  return (
    <div className="hp-page sg-site sg-security xsee-product-page min-h-screen">
      <HomeNav />
      <main className="hp-page-main mx-auto w-full max-w-[100vw]">
        <section className="xp-hero" aria-labelledby="sec-title">
          <div className="xp-wrap xp-hero-grid">
            <div className="xp-hero-copy">
              <p className="hp-eyebrow">Security &amp; trust</p>
              <h1 id="sec-title">
                Assessment access your team <span className="xp-serif">controls.</span>
              </h1>
              <p className="xp-lede">
                Xsee currently supports AWS. Access is granted by your team, requires no agents on your workloads, can be revoked at any time, and never changes your environment.
              </p>
              <div className="xp-actions">
                <a href="mailto:security@xsee.io?subject=Security%20documentation%20request" className="xp-btn xp-btn--primary">
                  Request security documentation
                </a>
                <Link href="/demo" className="xp-btn xp-btn--secondary">
                  Book a walkthrough
                </Link>
              </div>
            </div>
            <aside className="sx-note" aria-label="Current scope">
              <SignalMotif variant="security" />
              <h3>Current scope</h3>
              <p>
                Xsee currently supports AWS. If your team needs a narrower access scope, contact us before onboarding and we will work through it with you.
              </p>
            </aside>
          </div>
        </section>

        <SignalBridge quiet />
        <section className="xp-section" aria-labelledby="sec-principles">
          <div className="xp-wrap">
            <div className="xp-head xp-head--split">
              <p className="hp-eyebrow">What you can rely on</p>
              <h2 id="sec-principles">Four commitments about how access works.</h2>
            </div>
            <ul className="sx-principles">
              {PRINCIPLES.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SignalBridge steps={["Connect", "Inspect"]} focus={1} />
        <section className="xp-band xp-band--navy" aria-labelledby="sec-scope">
          <div className="xp-wrap xp-row xp-row--top">
            <div className="xp-copy">
              <p className="hp-eyebrow">Scope and data access</p>
              <h2 id="sec-scope">What assessment access can see.</h2>
              <p>
                The assessment uses read-only access to your AWS account to analyze configuration and permission information. Read-only access can be broader than configuration alone and may allow some stored data to be read. If your team needs a narrower scope, contact us before onboarding.
              </p>
            </div>
            <div className="sx-note">
              <h3>Hosting, encryption and retention</h3>
              <p>
                We share detailed security documentation directly with your team on request, rather than publishing it here.
              </p>
            </div>
          </div>
        </section>

        <SignalBridge quiet />
        <section className="xp-section" aria-labelledby="sec-contact">
          <div className="xp-wrap xp-row xp-row--top">
            <div className="xp-copy">
              <p className="hp-eyebrow">Contact</p>
              <h2 id="sec-contact">Security questions and responsible disclosure.</h2>
              <p>
                Ask for security documentation or a data processing agreement, or report a vulnerability. We review every report and reply to coordinate next steps. Please allow reasonable time to investigate before any public disclosure. A PGP key is available on request.
              </p>
            </div>
            <div className="sx-disclosure">
              <span className="hp-eyebrow">Email</span>
              <a className="sx-mail" href="mailto:security@xsee.io">security@xsee.io</a>
              <CopyEmailButton email="security@xsee.io" />
              <a href="mailto:security@xsee.io?subject=Data%20processing%20agreement%20request" className="xp-btn xp-btn--secondary">
                Request a data processing agreement <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </div>
  );
}
