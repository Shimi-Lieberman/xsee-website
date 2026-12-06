import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/pageMetadata";
import "../homepage.css";
import "./product.css";
import HomeNav from "@/components/homepage/HomeNav";
import AttackGraphCinematic from "@/components/homepage/AttackGraphCinematic";
import ProductHeroVisual from "@/components/product/ProductHeroVisual";
import Footer from "@/components/Footer";

export const metadata: Metadata = pageMetadata({
  title: "Xsee Product | AWS Attack-Path Validation",
  description:
    "From connected AWS exposures to an informed next step. Xsee shows the evidence behind each path, leaves remediation decisions to your team, and reassesses after changes.",
  path: "/product",
});

const FLOW = [
  { n: "01", title: "Connect", text: "Grant read-only assessment access to your AWS environment." },
  { n: "02", title: "Inspect", text: "Review connected exposures and the evidence behind each path." },
  { n: "03", title: "Decide", text: "Your team chooses what to fix and applies the changes." },
  { n: "04", title: "Reassess", text: "Check whether the path is closed after the change." },
];

const LEDGER = [
  { tag: "obs", label: "Observed", text: "A setting was read from your AWS configuration." },
  { tag: "sim", label: "Simulated", text: "A permission was evaluated against policy. It shows what is allowed, not that an attack was carried out." },
  { tag: "unt", label: "Untested", text: "No result is implied. The gap is shown rather than hidden." },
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
          <div className="xp-wrap xp-hero-grid">
            <div className="xp-hero-copy">
              <p className="hp-eyebrow">Product · AWS</p>
              <h1 id="xp-title">
                From connected exposures to an <span className="xp-serif">informed</span> next step.
              </h1>
              <p className="xp-lede">
                Xsee helps security teams understand how AWS exposures connect, see the evidence behind each path, and decide what to fix first. Your team stays in control of every change.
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
            <ProductHeroVisual />
          </div>
        </section>

        <section className="xp-section xp-section--flow" aria-labelledby="xp-how">
          <div className="xp-wrap">
            <div className="xp-head xp-head--split">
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

        <section className="xp-band xp-band--navy" aria-labelledby="xp-connect">
          <div className="xp-wrap xp-row">
            <div className="xp-copy">
              <p className="hp-eyebrow">1 · Connected AWS exposures</p>
              <h2 id="xp-connect">See how separate findings link into one path.</h2>
              <p>Xsee assesses your AWS environment and shows how individual exposures connect, so you can reason about a path rather than a pile of alerts.</p>
              <p className="xp-benefit">Benefit: understand which exposures matter together.</p>
            </div>
            <figure className="xp-figure">
              <div className="xp-visual xp-visual--image">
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

        <section className="xp-section" aria-labelledby="xp-evidence">
          <div className="xp-wrap">
            <div className="xp-head xp-head--split">
              <p className="hp-eyebrow">2 · Evidence with clear scope</p>
              <h2 id="xp-evidence">Know what was observed, simulated or untested.</h2>
            </div>
            <dl className="xp-ledger">
              {LEDGER.map((l) => (
                <div key={l.label} className="xp-ledger-row">
                  <dt><em className={`xp-tag xp-tag--${l.tag}`}>{l.label}</em></dt>
                  <dd>{l.text}</dd>
                </div>
              ))}
            </dl>
            <p className="xp-benefit xp-benefit--plain">Benefit: see the gaps as clearly as the findings.</p>
          </div>
        </section>

        <section className="xp-section xp-section--tint" aria-labelledby="xp-decide">
          <div className="xp-wrap xp-row xp-row--top">
            <div className="xp-copy">
              <p className="hp-eyebrow">3 · Team-controlled decisions</p>
              <h2 id="xp-decide">Decide what to fix first. Your team makes the change.</h2>
              <p>Xsee does not make changes in your AWS account. It gives your team the context to choose a priority and apply remediation through your own process.</p>
              <p className="xp-benefit">Benefit: focused effort with no surprise changes.</p>
            </div>
            <div className="xp-lanes" role="group" aria-label="Who does what">
              <div className="xp-lane">
                <h3 style={{ textTransform: 'none' }}>Xsee</h3>
                <ul>
                  <li>Assesses with read-only access</li>
                  <li>Connects exposures into paths</li>
                  <li>Shows the evidence behind each step</li>
                </ul>
              </div>
              <div className="xp-lane xp-lane--team">
                <h3>Your team</h3>
                <ul>
                  <li>Chooses what to fix first</li>
                  <li>Applies the change in AWS</li>
                  <li>Owns every change, end to end</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="xp-band xp-band--navy" aria-labelledby="xp-reassess">
          <div className="xp-wrap">
            <div className="xp-head xp-head--split">
              <p className="hp-eyebrow">4 · Post-change reassessment</p>
              <h2 id="xp-reassess">Check the result after every change.</h2>
            </div>
            <div className="xp-compare">
              <div className="xp-compare-col">
                <span className="xp-compare-k">Before the change</span>
                <ol className="xp-chain">
                  <li>Public-facing resource</li>
                  <li>Permission link</li>
                  <li>Sensitive data store</li>
                </ol>
                <p>The connected path is present.</p>
              </div>
              <div className="xp-compare-mid" aria-hidden="true">
                <span>Your team applies a change</span>
              </div>
              <div className="xp-compare-col xp-compare-col--after">
                <span className="xp-compare-k">Reassess the same path</span>
                <ol className="xp-chain xp-chain--open">
                  <li>Public-facing resource</li>
                  <li>Permission link</li>
                  <li>Sensitive data store</li>
                </ol>
                <p>Xsee checks whether the path has changed.</p>
              </div>
            </div>
            <p className="xp-compare-note">Illustrative comparison, not a live result. Benefit: confirm changes did what you intended.</p>
          </div>
        </section>

        <section className="xp-section" aria-labelledby="xp-receive">
          <div className="xp-wrap xp-row xp-row--top">
            <div className="xp-copy">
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
              <p>Book a walkthrough to see how Xsee fits your AWS environment and the questions your team is asking.</p>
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
