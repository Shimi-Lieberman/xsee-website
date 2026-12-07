"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, MousePointerClick } from "lucide-react";

type NodeId = "workload" | "identity" | "data";
type StatusLabel = "Observed" | "Simulated" | "Untested";

type PathNode = {
  id: NodeId;
  label: string;
  caption: string;
  icon: string;
  alt: string;
  status: StatusLabel;
  context: string;
};

/* Official AWS Architecture Icons, drawn unmodified. See public/aws-icons/ATTRIBUTION.md. */
const NODES: PathNode[] = [
  {
    id: "workload",
    label: "Workload",
    caption: "Where the sample begins",
    icon: "/aws-icons/Arch_Elastic-Load-Balancing_64.svg",
    alt: "AWS Elastic Load Balancing icon",
    status: "Observed",
    context: "A public-facing workload in the sample account. Observed means it was read from configuration.",
  },
  {
    id: "identity",
    label: "Identity",
    caption: "A role it can use",
    icon: "/aws-icons/Res_AWS-Identity-Access-Management_Role_48.svg",
    alt: "AWS IAM role icon",
    status: "Simulated",
    context: "An IAM role the workload may be able to use. Simulated means evaluated against policy, not an executed attack.",
  },
  {
    id: "data",
    label: "Data",
    caption: "What it might reach",
    icon: "/aws-icons/Arch_Amazon-RDS_64.svg",
    alt: "Amazon RDS icon",
    status: "Untested",
    context: "A data store the role might reach. Untested means access was not evaluated, so no result is implied.",
  },
];

export default function ProductHero() {
  const [active, setActive] = useState<NodeId>("workload");
  const [signal, setSignal] = useState<{ key: number; seg: "a" | "b" } | null>(null);
  const current = NODES.find((n) => n.id === active) ?? NODES[0];

  const select = (id: NodeId) => {
    if (id === active) return;
    setActive(id);
    if (id === "identity") setSignal((s) => ({ key: (s?.key ?? 0) + 1, seg: "a" }));
    else if (id === "data") setSignal((s) => ({ key: (s?.key ?? 0) + 1, seg: "b" }));
    else setSignal(null);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const buttons = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>(".ph-node"));
    const i = buttons.findIndex((b) => b === document.activeElement);
    const next = buttons[(Math.max(i, 0) + dir + buttons.length) % buttons.length];
    next.focus();
    select(NODES[buttons.indexOf(next)].id);
  };

  return (
    <section className="ph" aria-labelledby="xp-title">
      <div className="xp-wrap">
        <div className="ph-head">
          <div>
            <p className="hp-eyebrow">AWS ATTACK-PATH ASSESSMENT</p>
            <h1 id="xp-title">Cloud risk. Made clear.</h1>
          </div>
          <div className="ph-intro">
            <p>
              Xsee connects AWS exposures, surfaces evidence and gaps, and reassesses after your team makes a change.
            </p>
            <div className="xp-actions">
              <a href="#sample-scenario" className="xp-btn xp-btn--primary">
                Explore a sample path <ArrowRight size={16} aria-hidden="true" />
              </a>
              <Link href="/demo" className="xp-btn xp-btn--secondary">
                Book a walkthrough
              </Link>
            </div>
          </div>
        </div>

        <figure className="ph-scene" aria-label="Illustrative AWS path with three labeled stages">
          <div className="ph-canvas" role="group" aria-label="Path stages. Use arrow keys to move between stages." onKeyDown={onKeyDown}>
            <svg className="ph-art" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <g className="ph-geo">
                <circle cx="500" cy="190" r="170" />
                <circle cx="500" cy="190" r="118" />
                <rect x="404" y="94" width="192" height="192" rx="26" transform="rotate(45 500 190)" />
                <path d="M404 94 L596 286 M596 94 L404 286" />
              </g>
              <g className="ph-context">
                <path d="M270 70 C 330 90, 380 110, 440 120" />
                <path d="M730 64 C 680 90, 620 110, 560 120" />
                <path d="M600 330 C 560 300, 540 250, 520 170" />
                <circle cx="270" cy="70" r="16" />
                <circle cx="730" cy="64" r="16" />
                <circle cx="600" cy="330" r="16" />
              </g>
              <path className="ph-track" d="M160 255 C 300 255, 360 120, 500 120 C 640 120, 700 255, 840 255" />
              <path className="ph-trace" pathLength={1} d="M160 255 C 300 255, 360 120, 500 120" />
              {signal && (
                <path
                  key={signal.key}
                  className="ph-signal"
                  pathLength={1}
                  d={signal.seg === "a" ? "M160 255 C 300 255, 360 120, 500 120" : "M500 120 C 640 120, 700 255, 840 255"}
                />
              )}
            </svg>

            <svg className="ph-art ph-art--m" viewBox="0 0 400 520" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <g className="ph-geo">
                <circle cx="200" cy="260" r="130" />
                <circle cx="200" cy="260" r="86" />
              </g>
              <path className="ph-track" d="M90 90 C 90 150, 310 150, 310 260 C 310 340, 90 340, 90 430" />
              <path className="ph-trace" pathLength={1} d="M90 90 C 90 150, 310 150, 310 260" />
              {signal && (
                <path
                  key={signal.key}
                  className="ph-signal"
                  pathLength={1}
                  d={signal.seg === "a" ? "M90 90 C 90 150, 310 150, 310 260" : "M310 260 C 310 340, 90 340, 90 430"}
                />
              )}
            </svg>

            {NODES.map((node, i) => (
              <button
                key={node.id}
                type="button"
                className="ph-node"
                data-node={node.id}
                data-active={active === node.id}
                aria-pressed={active === node.id}
                style={{ ["--i" as string]: i }}
                onClick={() => select(node.id)}
              >
                <span className="ph-tile">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={node.icon} alt={node.alt} width={56} height={56} />
                </span>
                <span className="ph-label">
                  <strong>{node.label}</strong>
                  <small>{node.caption}</small>
                  <em data-status={node.status}>{node.status}</em>
                </span>
              </button>
            ))}

            <p className="ph-hint">
              <MousePointerClick size={14} aria-hidden="true" /> Select a stage for context
            </p>
          </div>

          <div className="ph-detail" aria-live="polite">
            <span className="ph-chip" data-status={current.status}>{current.status}</span>
            <p key={current.id}>
              <strong>{current.label}.</strong> {current.context}
            </p>
          </div>
          <figcaption className="ph-caption">Illustrative data. No live result or proven access is shown.</figcaption>
        </figure>
      </div>
    </section>
  );
}
