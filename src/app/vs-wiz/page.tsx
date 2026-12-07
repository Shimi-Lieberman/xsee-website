import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "../homepage.css";
import "../product/product.css";
import "./alongside.css";
import HomeNav from "@/components/homepage/HomeNav";
import Footer from "@/components/Footer";
import SignalBridge from "@/components/SignalBridge";

// Unlisted pending sourced, dated competitor claims (see docs/internal/public-copy-review.md).
export const metadata: Metadata = {
  title: "Xsee alongside your existing cloud security tooling",
  description:
    "Keep the tools your team already uses. Xsee adds an evidence-labeled AWS attack-path assessment of connected exposures, with your team in control of every change.",
  robots: { index: false, follow: false },
};

const STEPS = [
  {
    tag: "Your tooling",
    title: "Keeps doing what it does",
    copy: "Findings, posture and ownership stay where your team already manages them. Nothing to replace or migrate.",
  },
  {
    tag: "Xsee",
    title: "Assesses connected exposures",
    copy: "From read-only AWS configuration, Xsee shows how individual exposures can connect, and labels each step Observed, Simulated or Untested.",
  },
  {
    tag: "Your team",
    title: "Decides and applies the fix",
    copy: "Xsee does not change your environment. After your team applies a change, Xsee reassesses the same path.",
  },
] as const;

export default function AlongsidePage() {
  return (
    <div className="hp-page sg-site sg-vs-wiz xsee-product-page min-h-screen">
      <HomeNav />
      <main id="main" className="w-full" style={{ paddingTop: 0 }}>
        <section className="alongside-hero">
          <div className="xsee-container alongside-hero-inner">
            <p className="alongside-label">Alongside your tooling</p>
            <h1 className="alongside-title text-balance">Keep your tools. Add the path view.</h1>
            <p className="alongside-lede text-pretty">
              Xsee is a focused AWS attack-path assessment. It does not replace the cloud security tools your team already runs. It adds one thing: how separate exposures connect, with the evidence and gaps behind each path.
            </p>
          </div>
        </section>

        <SignalBridge quiet />
        <section className="alongside-flow" aria-labelledby="alongside-flow-title">
          <div className="xsee-container">
            <h2 id="alongside-flow-title" className="sr-only">
              How the pieces fit together
            </h2>
            <ol className="alongside-steps">
              {STEPS.map((step, i) => (
                <li key={step.tag} className={`alongside-step${step.tag === "Xsee" ? " is-xsee" : ""}`}>
                  <span className="alongside-step-tag">
                    <span aria-hidden="true">0{i + 1}</span> {step.tag}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </li>
              ))}
            </ol>
            <p className="alongside-note">
              Scope: Xsee assesses AWS environments only. How it fits your existing tooling is covered in a private
              technical walkthrough.
            </p>
          </div>
        </section>

        <SignalBridge steps={["Decide", "Reassess"]} focus={1} />
        <section className="alongside-cta">
          <div className="xsee-container alongside-cta-inner">
            <h2 className="text-balance">See it on a sample scenario.</h2>
            <div className="alongside-cta-actions">
              <Link href="/demo" className="btn btn-primary inline-flex min-h-11 items-center gap-2 px-6">
                Book a walkthrough <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/product" className="alongside-link">
                Explore the product
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
