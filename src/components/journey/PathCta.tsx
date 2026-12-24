"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

type Props = {
  id?: string;
  headingId: string;
  lede: string;
  exploreHref: string;
  exploreLabel: string;
  onPrimary?: () => void;
};

/** Closing call to action drawn from the Xsee symbol: angular path, notched corners. */
export default function PathCta({ id, headingId, lede, exploreHref, exploreLabel, onPrimary }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} className={`pc${seen ? " is-in" : ""}`} aria-labelledby={headingId}>
      <div className="pc-panel">
        <svg className="pc-art" viewBox="0 0 800 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
          <path className="pc-frame" pathLength={1} d="M560 20 H760 V120 M760 180 V280 H560" />
          <path className="pc-track" pathLength={1} d="M420 250 H500 L560 190 H640 L700 130 H780" />
          <circle className="pc-n pc-n1" cx="420" cy="250" r="6" />
          <circle className="pc-n pc-n2" cx="560" cy="190" r="6" />
          <circle className="pc-n pc-n3" cx="700" cy="130" r="6" />
          <circle className="pc-n pc-n4" cx="780" cy="130" r="9" />
        </svg>
        <div className="pc-copy">
          <p className="pc-kicker">Connect · Inspect · Decide · Reassess</p>
          <h2 id={headingId} className="text-balance">
            Your next move. Made clear.
          </h2>
          <p className="pc-lede text-pretty">{lede}</p>
          <div className="pc-actions">
            <Link href="/demo" className="pc-primary" onClick={onPrimary}>
              Book a walkthrough <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a href={exploreHref} className="pc-link">
              {exploreLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
