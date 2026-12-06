"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import "./signal-bridge.css";

type Props = {
  /** Ordered stage labels shown as nodes along the path. */
  steps?: string[];
  /** Index of the stage this bridge leads into; it gets the emphasised node. */
  focus?: number;
  /** Decorative hairline only: no labels, no motion. */
  quiet?: boolean;
};

const DEFAULT_STEPS = ["Connect", "Inspect", "Decide", "Reassess"];

/**
 * Subtle magenta path that links two marketing sections. Text is always
 * readable; only the path draw and one node pulse play, once, on entering view.
 */
export default function SignalBridge({ steps = DEFAULT_STEPS, focus = 0, quiet = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || quiet) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [quiet]);

  if (quiet) {
    return (
      <div className="sb sb--quiet" role="presentation" aria-hidden="true">
        <span className="sb-rule" />
      </div>
    );
  }

  return (
    <div ref={ref} className={`sb${seen ? " is-in" : ""}`} role="group" aria-label={steps.join(", then ")}>
      <ol className="sb-track">
        {steps.map((label, i) => (
          <Fragment key={label}>
            {i > 0 && (
              <li className="sb-link" aria-hidden="true">
                <svg viewBox="0 0 100 12" preserveAspectRatio="none" focusable="false">
                  <path
                    d="M0 6 C28 0, 72 12, 100 6"
                    pathLength={1}
                    vectorEffect="non-scaling-stroke"
                    style={{ transitionDelay: `${(i - 1) * 260}ms` }}
                  />
                </svg>
              </li>
            )}
            <li className={`sb-step${i === focus ? " is-focus" : ""}`}>
              <span className="sb-node" aria-hidden="true" />
              <span className="sb-label">{label}</span>
            </li>
          </Fragment>
        ))}
      </ol>
    </div>
  );
}
