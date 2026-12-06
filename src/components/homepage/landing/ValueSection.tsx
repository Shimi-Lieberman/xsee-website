import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ValueReveal from "./ValueReveal";
import { ConnectedArt, EvidenceArt, ReassessArt } from "./ValueArt";

const POINTS = [
  {
    title: "Understand connected exposures.",
    body: "Xsee shows how individual AWS exposures link together, so priorities reflect what can be reached.",
    Art: ConnectedArt,
  },
  {
    title: "Prioritize with evidence.",
    body: "Each path includes the evidence behind it, with any gaps clearly marked.",
    Art: EvidenceArt,
  },
  {
    title: "Reassess after a change.",
    body: "After your team applies a fix, Xsee reassesses the relevant path and records the result.",
    Art: ReassessArt,
  },
];

export default function ValueSection() {
  return (
    <section id="value" className="lp-vx" aria-labelledby="lp-value-title" data-nav-tone="light">
      <div className="lp-vx-inner">
        <div className="lp-vx-head">
          <p className="lp-vx-eyebrow">What <span className="brand-name">Xsee</span> gives your team</p>
          <h2 id="lp-value-title" className="lp-vx-title text-balance">
            Clear decisions about which paths to close.
          </h2>
        </div>

        <ul className="lp-vx-list">
          {POINTS.map(({ title, body, Art }) => (
            <li key={title} className="lp-vx-item">
              <ValueReveal>
                <Art />
              </ValueReveal>
              <div className="lp-vx-copy">
                <h3>{title}</h3>
                <p className="text-pretty">{body}</p>
              </div>
            </li>
          ))}
        </ul>

        <Link href="/product#xp-connect" className="lp-vx-link">
          See how a path is built from evidence
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
