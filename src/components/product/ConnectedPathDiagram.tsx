"use client";

import { useState } from "react";

const NODES = [
  {
    id: "workload",
    kind: "Public-facing workload",
    name: "Web service behind a load balancer",
    tag: { cls: "obs", text: "Observed" },
    detail: "Observed configuration: its listener accepts traffic from the internet. This is the starting point of the sample path.",
    faint: "Static assets bucket",
  },
  {
    id: "identity",
    kind: "Identity and permissions",
    name: "Deployment role",
    tag: null,
    detail: "The role exists in the account. Policy evaluation says it may pass a production role onward. That is a relationship on paper, not an action taken.",
    faint: "Read-only audit role",
  },
  {
    id: "resource",
    kind: "Sensitive resource",
    name: "Customer records database",
    tag: null,
    detail: "Sample resource at the end of the path. Whether the last step can actually be reached was not assessed, so it stays marked untested.",
    faint: "Logging queue",
  },
] as const;

const LINKS = [
  { cls: "sim", text: "Simulated relationship", note: "Allowed by policy, not executed" },
  { cls: "unt", text: "Untested access", note: "No result implied" },
] as const;

export default function ConnectedPathDiagram() {
  const [active, setActive] = useState<string>(NODES[0].id);
  const current = NODES.find((n) => n.id === active) ?? NODES[0];

  return (
    <div className="cp">
      <ol className="cp-path" aria-label="Sample path with three connected resources">
        {NODES.map((n, i) => (
          <li key={n.id} className="cp-item">
            <div className="cp-row">
              <button
                type="button"
                className="cp-node"
                aria-pressed={active === n.id}
                aria-controls="cp-detail"
                onClick={() => setActive(n.id)}
              >
                <span className="cp-kind">{n.kind}</span>
                <span className="cp-name">{n.name}</span>
                {n.tag ? <span className={`cp-tag cp-tag--${n.tag.cls}`}>{n.tag.text}</span> : null}
              </button>
              <span className="cp-faint" aria-hidden="true">{n.faint}</span>
            </div>
            {i < LINKS.length ? (
              <div className={`cp-link cp-link--${LINKS[i].cls}`}>
                <span className="cp-line" aria-hidden="true" />
                <span className="cp-link-text">
                  <span className={`cp-tag cp-tag--${LINKS[i].cls}`}>{LINKS[i].text}</span>
                  <span className="cp-note">{LINKS[i].note}</span>
                </span>
              </div>
            ) : null}
          </li>
        ))}
      </ol>
      <p id="cp-detail" className="cp-detail" aria-live="polite">
        <strong>{current.name}.</strong> {current.detail}
      </p>
      <p className="cp-caption">Illustrative data. Links show context, not an executed or validated attack.</p>
    </div>
  );
}
