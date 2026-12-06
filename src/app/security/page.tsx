import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/pageMetadata";
import "../homepage.css";
import "../product/product.css";
import HomeNav from "@/components/homepage/HomeNav";
import Footer from "@/components/Footer";
import CopyEmailButton from "@/components/CopyEmailButton";

export const metadata: Metadata = pageMetadata({
  title: "Security & Trust | XSEE",
  description:
    "How XSEE assessment access works for AWS: team-controlled, read-only, no workload agents, revocable, and your team controls every change.",
  path: "/security",
});

const PRINCIPLES = [
  { title: "Access your team controls", text: "Your team creates the assessment access and decides its scope." },
  { title: "No workload agents", text: "Nothing is installed on your instances or deployed into your workloads." },
  { title: "Revocable at any time", text: "Remove the access in your AWS account to end XSEE access." },
  { title: "Your team controls changes", text: "XSEE does not make changes in your AWS account. Your team decides and applies any remediation." },
];

export default function SecurityPage() {
  return (
    <div className="hp-page xsee-product-page min-h-screen">
      <HomeNav />
      <main className="hp-page-main mx-auto w-full max-w-[100vw]">
        <section className="xp-hero" aria-labelledby="sec-title">
          <div className="xp-wrap">
            <p className="hp-eyebrow">Security &amp; trust</p>
            <h1 id="sec-title">Assessment access your team controls.</h1>
            <p className="xp-lede">
              XSEE currently supports AWS. Access is granted by your team, requires no agents on your workloads, can be revoked at any time, and never changes your environment.
            </p>
            <div className="xp-actions">
              <a
                href="mailto:security@xsee.io?subject=Security%20documentation%20request"
                className="xp-btn xp-btn--primary"
              >
                Request security documentation
              </a>
              <Link href="/demo" className="xp-btn xp-btn--secondary">
                Book a walkthrough
              </Link>
            </div>
          </div>
        </section>

        <section className="xp-section" aria-labelledby="sec-principles">
          <div className="xp-wrap">
            <div className="xp-head">
              <p className="hp-eyebrow">What you can rely on</p>
              <h2 id="sec-principles">Four commitments about how access works.</h2>
            </div>
            <ul className="xp-receive" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
              {PRINCIPLES.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="xp-section xp-section--tint" aria-labelledby="sec-scope">
          <div className="xp-wrap xp-row xp-row--top">
            <div className="xp-copy">
              <p className="hp-eyebrow">Scope and data access</p>
              <h2 id="sec-scope">What assessment access can see.</h2>
              <p>
                The assessment uses read-only access to your AWS account to analyze configuration and permission information. Read-only access can be broader than configuration alone and may allow some stored data to be read. If your team needs a narrower scope, contact us before onboarding.
              </p>
            </div>
            <div className="xp-copy">
              <p className="hp-eyebrow">Hosting, encryption and retention</p>
              <h2>Detailed documentation, shared privately.</h2>
              <p>
                We share detailed security documentation directly with your team on request, rather than publishing it here.
              </p>
            </div>
          </div>
        </section>

        <section className="xp-section" aria-labelledby="sec-contact">
          <div className="xp-wrap xp-row">
            <div className="xp-copy">
              <p className="hp-eyebrow">Contact</p>
              <h2 id="sec-contact">Security questions and responsible disclosure.</h2>
              <p>
                Ask for security documentation or a data processing agreement, or report a vulnerability. We review every report and reply to coordinate next steps. Please allow reasonable time to investigate before any public disclosure. A PGP key is available on request.
              </p>
            </div>
            <div className="xp-receive" style={{ display: "flex", flexDirection: "column", gap: 12, margin: 0 }}>
              <div className="xp-close" style={{ padding: 24 }}>
                <p style={{ margin: 0, fontSize: 14, color: "#c3c8d4" }}>Email</p>
                <a href="mailto:security@xsee.io" style={{ display: "inline-block", marginTop: 6, color: "#ff9ccb", fontSize: 18, fontWeight: 600 }}>
                  security@xsee.io
                </a>
                <div style={{ marginTop: 14 }}>
                  <CopyEmailButton email="security@xsee.io" />
                </div>
              </div>
              <a
                href="mailto:security@xsee.io?subject=Data%20processing%20agreement%20request"
                className="xp-btn xp-btn--secondary"
              >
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
