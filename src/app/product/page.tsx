import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/pageMetadata";
import "../homepage.css";
import "./product.css";
import HomeNav from "@/components/homepage/HomeNav";
import AttackGraphCinematic from "@/components/homepage/AttackGraphCinematic";
import Footer from "@/components/Footer";

export const metadata: Metadata = pageMetadata({
  title: "XSEE Product | AWS Attack-Path Validation",
  description:
    "From connected AWS exposures to an informed next step. XSEE shows the evidence behind each path, leaves remediation decisions to your team, and reassesses after changes.",
  path: "/product",
});

const FLOW = [
  { n: "01", title: "Connect", text: "Grant read-only assessment access to your AWS environment." },
  { n: "02", title: "Inspect", text: "Review connected exposures and the evidence behind each path." },
  { n: "03", title: "Decide", text: "Your team chooses what to fix and applies the changes." },
  { n: "04", title: "Reassess", text: "Check whether the path is closed after the change." },
];

const RECEIVE = [
  { title: "Prioritized paths", text: "Connected exposures grouped as paths, so you can see what links together." },
  { title: "Labeled evidence", text: "Each step shows whether it was observed, simulated or untested." },
  { title: "Reassessment results", text: "A follow-up view after your team makes changes." },
];

export default function ProductPage() {
  return (
    <div className="hp-page xsee-product-page min-h-screen">
      <HomeNav />
      <main className="hp-page-main mx-auto w-full max-w-[100vw]">
        <section className="xp-hero" aria-labelledby="xp-title">
          <div className="xp-wrap">
            <p className="hp-eyebrow">Product · AWS</p>
            <h1 id="xp-title">From connected exposures to an informed next step.</h1>
            <p className="xp-lede">
              XSEE helps security teams understand how AWS exposures connect, see the evidence behind each path, and decide what to fix first. Your team stays in control of every change.
            </p>
            <div className="xp-actions">
              <Link href="/demo" className="xp-btn xp-btn--primary">
                Book a walkthrough <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a href="#sample-scenario" className="xp-btn xp-btn--secondary">
                See a sample scenario
              </a>
            </div>
          </div>
        </section>

        <section className="xp-section" aria-labelledby="xp-how">
          <div className="xp-wrap">
            <div className="xp-head">
              <p className="hp-eyebrow">How it works</p>
              <h2 id="xp-how">Four steps, one connected story.</h2>
            </div>
            <ol className="xp-flow">
              {FLOW.map((s) => (
                <li key={s.n}>
                  <i>{s.n}</i>
                  <b>{s.title}</b>
                  <span>{s.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="xp-section" aria-labelledby="xp-connect">
          <div className="xp-wrap xp-row">
            <div className="xp-copy">
              <p className="hp-eyebrow">1 · Connected AWS exposures</p>
              <h2 id="xp-connect">See how separate findings link into one path.</h2>
              <p>XSEE assesses your AWS environment and shows how individual exposures connect, so you can reason about a path rather than a pile of alerts.</p>
              <p className="xp-benefit">Benefit: understand which exposures matter together.</p>
            </div>
            <figure className="xp-figure">
              <div className="xp-visual">
                <Image
                  src="/images/exposure-path.webp"
                  alt="Abstract network of resources with one highlighted path connecting several nodes"
                  width={848}
                  height={1264}
                  sizes="(max-width: 900px) 92vw, 540px"
                />
              </div>
              <figcaption className="xp-caption">
                <strong>Concept illustration</strong> · not customer data
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="xp-section xp-section--tint" aria-labelledby="xp-evidence">
          <div className="xp-wrap xp-row xp-row--flip">
            <div className="xp-copy">
              <p className="hp-eyebrow">2 · Evidence with clear scope</p>
              <h2 id="xp-evidence">Know what was observed, simulated or untested.</h2>
              <p>
                Each step is labeled. Observed means a setting was read from your AWS configuration. Simulated means a permission was evaluated against policy, which shows what is allowed, not that an attack was carried out. Untested means no result is implied.
              </p>
              <p className="xp-benefit">Benefit: see the gaps as clearly as the findings.</p>
            </div>
            <figure className="xp-figure">
              <div className="xp-visual xp-diagram" role="img" aria-label="Concept diagram of three steps labeled observed, simulated and untested">
                <div className="xp-node"><span>Network rule on a public-facing resource</span><em className="xp-tag--obs">Observed</em></div>
                <span className="xp-link" aria-hidden="true" />
                <div className="xp-node"><span>Role permission evaluated against policy</span><em className="xp-tag--sim">Simulated</em></div>
                <span className="xp-link" aria-hidden="true" />
                <div className="xp-node"><span>Access to a sensitive data store</span><em className="xp-tag--unt">Untested</em></div>
              </div>
              <figcaption className="xp-caption">
                <strong>Concept diagram</strong> · illustrative labels, not customer data
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="xp-section" aria-labelledby="xp-decide">
          <div className="xp-wrap xp-row">
            <div className="xp-copy">
              <p className="hp-eyebrow">3 · Team-controlled decisions</p>
              <h2 id="xp-decide">Decide what to fix first. Your team makes the change.</h2>
              <p>XSEE does not make changes in your AWS account. It gives your team the context to choose a priority and apply remediation through your own process.</p>
              <p className="xp-benefit">Benefit: focused effort with no surprise changes.</p>
            </div>
            <figure className="xp-figure">
              <div className="xp-visual xp-diagram" role="img" aria-label="Concept diagram of a team reviewing paths, choosing a priority and applying a change">
                <div className="xp-node"><span>Review connected paths</span><em className="xp-tag--unt">XSEE</em></div>
                <span className="xp-link" aria-hidden="true" />
                <div className="xp-node"><span>Choose what to fix first</span><em className="xp-tag--obs">Your team</em></div>
                <span className="xp-link" aria-hidden="true" />
                <div className="xp-node"><span>Apply the change in AWS</span><em className="xp-tag--obs">Your team</em></div>
              </div>
              <figcaption className="xp-caption">
                <strong>Concept diagram</strong> · illustrative workflow
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="xp-section xp-section--tint" aria-labelledby="xp-reassess">
          <div className="xp-wrap xp-row xp-row--flip">
            <div className="xp-copy">
              <p className="hp-eyebrow">4 · Post-change reassessment</p>
              <h2 id="xp-reassess">Check the result after every change.</h2>
              <p>After your team remediates, reassess the same path to see whether it has changed, so follow-up is based on evidence rather than assumption.</p>
              <p className="xp-benefit">Benefit: confirm changes did what you intended.</p>
            </div>
            <figure className="xp-figure">
              <div className="xp-visual xp-diagram" role="img" aria-label="Concept diagram comparing a path before and after a change">
                <div className="xp-node"><span>Before change: path present</span><em className="xp-tag--sim">Before</em></div>
                <span className="xp-link" aria-hidden="true" />
                <div className="xp-node"><span>Team applies remediation</span><em className="xp-tag--unt">Change</em></div>
                <span className="xp-link" aria-hidden="true" />
                <div className="xp-node"><span>Reassess the same path</span><em className="xp-tag--obs">After</em></div>
              </div>
              <figcaption className="xp-caption">
                <strong>Concept diagram</strong> · illustrative, not a live result
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="xp-section" aria-labelledby="xp-receive">
          <div className="xp-wrap">
            <div className="xp-head">
              <p className="hp-eyebrow">What teams receive</p>
              <h2 id="xp-receive">Clear outputs your team can act on.</h2>
            </div>
            <ul className="xp-receive">
              {RECEIVE.map((r) => (
                <li key={r.title}>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="sample-scenario" className="xp-section xp-section--tint" aria-labelledby="xp-sample">
          <div className="xp-wrap">
            <div className="xp-head">
              <p className="hp-eyebrow">Sample scenario</p>
              <h2 id="xp-sample">A path, assembled from connected resources.</h2>
              <p>Sample resource names and events for explanation only. Not a live customer environment.</p>
            </div>
            <div className="xp-sample" style={{ marginTop: 28 }}>
              <AttackGraphCinematic />
            </div>
          </div>
        </section>

        <section className="xp-section" aria-labelledby="xp-cta">
          <div className="xp-wrap">
            <div className="xp-close">
              <h2 id="xp-cta">See it with your team.</h2>
              <p>Book a walkthrough to see how XSEE fits your AWS environment and the questions your team is asking.</p>
              <div className="xp-actions">
                <Link href="/demo" className="xp-btn xp-btn--primary">
                  Book a walkthrough <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/security" className="xp-btn xp-btn--secondary">Review security</Link>
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </div>
  );
}
