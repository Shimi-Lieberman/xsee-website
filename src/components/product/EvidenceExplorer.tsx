"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

const STATES = [
  {
    id: "obs",
    label: "Observed",
    summary: "Read from your AWS configuration.",
    example: "The listener on the public-facing load balancer accepts traffic from the internet.",
    source: "Configuration read",
    establishes: "This setting existed in the account when it was assessed.",
    doesNot: "That anyone has used it, or that the next step in the path can be reached.",
  },
  {
    id: "sim",
    label: "Simulated",
    summary: "Evaluated against policy, not executed.",
    example: "The deployment role is allowed to pass the production role to a function, according to policy evaluation.",
    source: "Policy evaluation",
    establishes: "What the permissions allow on paper.",
    doesNot: "That an attack was carried out. A simulation is not executed proof.",
  },
  {
    id: "unt",
    label: "Untested",
    summary: "No result implied. The gap stays visible.",
    example: "Whether the function's runtime conditions would let the escalation complete.",
    source: "Not assessed",
    establishes: "Nothing. The question is listed so it is not mistaken for an answer.",
    doesNot: "That the step is safe, or that it is exposed.",
  },
] as const;

export default function EvidenceExplorer() {
  const [active, setActive] = useState(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = STATES.length - 1;
    let next = active;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };

  const s = STATES[active];

  return (
    <div className="xe">
      <div className="xe-tabs" role="tablist" aria-label="Evidence labels" onKeyDown={onKeyDown}>
        {STATES.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${t.id}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel`}
            tabIndex={i === active ? 0 : -1}
            className={`xe-tab xe-tab--${t.id}`}
            onClick={() => setActive(i)}
          >
            <span className="xe-tab-label">{t.label}</span>
            <span className="xe-tab-sum">{t.summary}</span>
          </button>
        ))}
      </div>

      <div
        key={s.id}
        role="tabpanel"
        id={`${base}-panel`}
        aria-labelledby={`${base}-tab-${s.id}`}
        tabIndex={0}
        className={`xe-panel xe-panel--${s.id}`}
      >
        <div className="xe-example">
          <p className="xe-kicker">Sample step · {s.source}</p>
          <p className="xe-quote">{s.example}</p>
          <p className="xe-note">Illustrative example from the sample scenario. Not a live result.</p>
        </div>
        <dl className="xe-meaning">
          <div>
            <dt>What it establishes</dt>
            <dd>{s.establishes}</dd>
          </div>
          <div>
            <dt>What it does not</dt>
            <dd>{s.doesNot}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
