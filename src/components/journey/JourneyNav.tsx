"use client";

import { useEffect, useState } from "react";

export type JourneyStop = { label: string; target: string };

type Props = {
  stops: JourneyStop[];
  /** Element id after which the navigator stays out of the way (closing CTA). */
  hideAt?: string;
  /** Element id before which the navigator is not shown (hero). */
  showAfter?: string;
};

/**
 * Compact Connect > Inspect > Decide > Reassess navigator. Plain anchor links,
 * native scrolling, current section follows natural scroll position.
 */
export default function JourneyNav({ stops, hideAt, showAfter }: Props) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.38;
      let current = 0;
      stops.forEach((s, i) => {
        const el = document.getElementById(s.target);
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);

      const first = document.getElementById(showAfter ?? stops[0].target);
      const end = hideAt ? document.getElementById(hideAt) : null;
      const pastStart = first ? first.getBoundingClientRect().bottom < window.innerHeight * 0.5 : true;
      const atEnd = end ? end.getBoundingClientRect().top < window.innerHeight * 0.7 : false;
      setVisible(pastStart && !atEnd);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [stops, hideAt, showAfter]);

  return (
    <nav className={`jn${visible ? " is-visible" : ""}`} aria-label="Xsee journey">
      <ol className="jn-list">
        {stops.map((s, i) => (
          <li key={s.label}>
            <a
              href={`#${s.target}`}
              className="jn-link"
              aria-current={active === i ? "step" : undefined}
              tabIndex={visible ? 0 : -1}
            >
              <span className="jn-dot" aria-hidden="true" />
              <span className="jn-text">{s.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
