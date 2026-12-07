"use client";

import { useEffect, useRef, useState } from "react";

type NodeId = "workload" | "identity" | "data";

type Status = {
  label: "Observed" | "Simulated" | "Untested";
  note: string;
};

type Node = {
  id: NodeId;
  label: string;
  kind: string;
  icon: string;
  alt: string;
  x: number;
  y: number;
  text: string;
  status: Status;
};

/* Official AWS Architecture Icons, drawn unmodified. See public/aws-icons/ATTRIBUTION.md. */
const NODES: Node[] = [
  {
    id: "workload",
    label: "Workload",
    kind: "Where the sample begins",
    icon: "/aws-icons/Arch_Elastic-Load-Balancing_64.svg",
    alt: "AWS Elastic Load Balancing icon",
    x: 17.5,
    y: 66,
    text: "The sample path starts at a workload in an AWS account.",
    status: { label: "Observed", note: "Configuration observation" },
  },
  {
    id: "identity",
    label: "Identity",
    kind: "A role it can use",
    icon: "/aws-icons/Res_AWS-Identity-Access-Management_Role_48.svg",
    alt: "AWS IAM role icon",
    x: 50,
    y: 27,
    text: "The workload is linked to an IAM role whose permissions are worth a closer look.",
    status: { label: "Simulated", note: "Policy evaluation, not an executed attack" },
  },
  {
    id: "data",
    label: "Data and context",
    kind: "What it might reach",
    icon: "/aws-icons/Arch_Amazon-RDS_64.svg",
    alt: "Amazon RDS icon",
    x: 82.5,
    y: 63,
    text: "Whether the role reaches this data depends on conditions that still need review.",
    status: { label: "Untested", note: "Additional conditions require investigation" },
  },
];

export default function HeroPathArt() {
  const [active, setActive] = useState<NodeId>("workload");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.motion = "play";
  }, []);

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
    const buttons = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>(".hp-node"));
    const i = buttons.findIndex((b) => b === document.activeElement);
    const next = buttons[(Math.max(i, 0) + dir + buttons.length) % buttons.length];
    next.focus();
    select(NODES[buttons.indexOf(next)].id);
  };

  return (
    <div className="hp" ref={rootRef}>
      <p className="hp-label">Illustrative sample path</p>

      <div className="hp-art" role="group" aria-label="Sample path stages. Use arrow keys to move between stages." onKeyDown={onKeyDown}>
        <svg
          className="hp-lines"
          viewBox="0 0 600 350"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            className="hp-track"
            d="M105 231 C 175 231, 225 95, 300 95 C 380 95, 425 220, 495 220"
          />
          <path
            className="hp-trace hp-trace-a"
            pathLength={1}
            d="M105 231 C 175 231, 225 95, 300 95"
          />
          <path
            className="hp-trace hp-trace-b"
            pathLength={1}
            d="M300 95 C 380 95, 425 220, 495 220"
          />
          {signal && (
            <path
              key={signal.key}
              className="hp-signal"
              pathLength={1}
              d={
                signal.seg === "a"
                  ? "M105 231 C 175 231, 225 95, 300 95"
                  : "M300 95 C 380 95, 425 220, 495 220"
              }
            />
          )}
        </svg>

        <span
          className="hp-ring"
          aria-hidden="true"
          style={{ left: `${current.x}%`, top: `${current.y}%` }}
        >
          <svg viewBox="0 0 100 100" focusable="false">
            <circle cx="50" cy="50" r="46" />
          </svg>
          <i />
        </span>

        {NODES.map((node, index) => (
          <button
            key={node.id}
            type="button"
            className="hp-node"
            data-active={active === node.id}
            data-untested={node.status.label === "Untested"}
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              ["--i" as string]: index,
            }}
            aria-pressed={active === node.id}
            onClick={() => select(node.id)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={node.icon} alt={node.alt} width={64} height={64} />
            <span className="hp-node-label">
              <strong>{node.label}</strong>
              <small>{node.kind}</small>
            </span>
          </button>
        ))}
      </div>

      <div className="hp-detail" aria-live="polite">
        <span className="hp-chip" data-status={current.status.label}>
          {current.status.label}
        </span>
        <p key={current.id}>
          <strong>{current.label}.</strong> {current.text}
          <small>{current.status.note}. Sample data; no access is proven.</small>
        </p>
      </div>
    </div>
  );
}
