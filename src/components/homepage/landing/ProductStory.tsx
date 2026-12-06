"use client";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  Search,
  SlidersHorizontal,
  ShieldCheck,
  CircleHelp,
  Clock3,
  FileSearch,
  Check,
  ChevronRight,
} from "lucide-react";

const STEPS = [
  {
    label: "Trace the path",
    icon: GitBranch,
    title: "A permission becomes a path worth investigating.",
    body: "A deployment role can pass a production role and create a Lambda function. See the connections together, then examine whether the conditions for escalation are present.",
    focus: "The question",
    takeaway:
      "Could these permissions create a route to a more privileged identity?",
  },
  {
    label: "Inspect evidence",
    icon: Search,
    title: "Understand what the evidence actually supports.",
    body: "Review the policy observation and permission simulation behind the route. Keep the gap visible: permission to perform an action is not proof that an attacker successfully performed it.",
    focus: "The evidence",
    takeaway:
      "Configuration observed. Permission simulated. Runtime execution untested.",
  },
  {
    label: "Review the fix",
    icon: SlidersHorizontal,
    title: "Choose a precise change with the owner.",
    body: "Review removing the relevant PassRole permission. Check deployment dependencies and business impact before your team approves and applies a change.",
    focus: "The decision",
    takeaway:
      "A proposed change, with its tradeoffs visible. Your team remains in control.",
  },
  {
    label: "Verify the outcome",
    icon: ShieldCheck,
    title: "A proposed fix is the start of verification.",
    body: "After your team changes the policy, reassess the relevant path. Record what was checked, what changed, and anything still unresolved before treating the work as complete.",
    focus: "The outcome",
    takeaway: "This example is awaiting reassessment. Closure is not assumed.",
  },
];

const PATH_NODES: [string, string, string, string?][] = [
  ["CI", "ci-deploy", "IAM role", "/aws-icons/Res_AWS-Identity-Access-Management_Role_48.svg"],
  ["↗", "PassRole", "Permission"],
  ["λ", "CreateFunction", "Lambda action", "/aws-icons/Arch_AWS-Lambda_64.svg"],
  ["◇", "production-role", "Target identity", "/aws-icons/Res_AWS-Identity-Access-Management_Role_48.svg"],
];
const LIT: number[][] = [[0, 1, 2, 3], [1, 2], [1], [0, 1, 2, 3]];

export default function ProductStory() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];
  return (
    <section
      id="product-story"
      className="pr-story"
      aria-labelledby="pr-story-title"
    >
      <div className="pr-section-inner">
        <div className="pr-section-heading">
          <p className="pr-kicker">One path. A clearer decision.</p>
          <h2 id="pr-story-title">
            From connected permissions
            <br />
            to a considered next step.
          </h2>
          <p>
            Follow an illustrative AWS permission escalation scenario through
            the Xsee workflow.
          </p>
        </div>
        <div className="pr-step-nav" aria-label="Product story steps">
          {STEPS.map((item, index) => (
            <button
              key={item.label}
              id={`pr-step-${index}`}
              type="button"
              aria-pressed={active === index}
              aria-controls="pr-story-panel"
              className={active === index ? "is-active" : ""}
              onClick={() => setActive(index)}
            >
              <span className="pr-step-number">0{index + 1}</span>
              <item.icon size={18} aria-hidden="true" />
              <span>{item.label}</span>
              <ChevronRight
                size={15}
                className="pr-step-chevron"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
        <div
          id="pr-story-panel"
          className="pr-story-panel"
          role="region"
          aria-labelledby={`pr-step-${active}`}
        >
          <div className="pr-story-copy">
            <span className="pr-story-index">
              0{active + 1} / INVESTIGATION TO OUTCOME
            </span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
            <div className="pr-takeaway">
              <span>{step.focus}</span>
              <p>{step.takeaway}</p>
            </div>
            <span className="pr-sample-note">
              <CircleHelp size={14} aria-hidden="true" /> Illustrative scenario.
              No actions run in AWS.
            </span>
          </div>
          <div className="pr-investigation">
            <div className="pr-investigation-header">
              <span>
                <GitBranch size={16} aria-hidden="true" /> Permission escalation
                review
              </span>
              <span className="pr-sample-pill">Example</span>
            </div>
            <div
              className="pr-path"
              aria-label="Deployment role through PassRole and Lambda creation to a production role"
            >
              {PATH_NODES.map(([symbol, name, type, icon], i) => (
                <div
                  className={`pr-path-item${LIT[active].includes(i) ? "" : " is-dim"}`}
                  key={name}
                >
                  <div
                    className={`pr-resource pr-resource-${i}${icon ? " pr-resource-icon" : ""}`}
                  >
                    {icon ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={icon} alt="" width={44} height={44} />
                    ) : (
                      <span>{symbol}</span>
                    )}
                  </div>
                  <strong>{name}</strong>
                  <small>{type}</small>
                  {i < 3 ? (
                    <ArrowRight
                      className="pr-path-arrow"
                      size={20}
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              ))}
            </div>
            <div className="pr-review-content" key={active}>
              {active < 2 ? (
                <>
                  <div className="pr-review-row">
                    <span className="pr-evidence-icon">
                      <FileSearch size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>Role policy includes PassRole</strong>
                      <small>Configuration observation</small>
                    </div>
                    <span className="pr-status pr-status-observed">
                      Observed
                    </span>
                  </div>
                  <div className="pr-review-row">
                    <span className="pr-evidence-icon">
                      <Check size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>PassRole allowed in simulation</strong>
                      <small>Policy evaluation, not an executed attack</small>
                    </div>
                    <span className="pr-status pr-status-simulated">
                      Simulated
                    </span>
                  </div>
                  <div className="pr-review-row">
                    <span className="pr-evidence-icon">
                      <CircleHelp size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>Successful runtime execution</strong>
                      <small>Additional conditions require investigation</small>
                    </div>
                    <span className="pr-status pr-status-pending">
                      Untested
                    </span>
                  </div>
                </>
              ) : active === 2 ? (
                <div className="pr-fix-card">
                  <span className="pr-status pr-status-simulated">
                    Proposed change
                  </span>
                  <h4>Remove the relevant PassRole permission</h4>
                  <div className="pr-policy-change">
                    <code>iam:PassRole</code>
                    <ArrowRight size={17} aria-hidden="true" />
                    <span>Remove from policy</span>
                  </div>
                  <p>
                    Review legitimate deployment dependencies with the owner
                    before applying.
                  </p>
                  <div className="pr-review-footer">
                    <ShieldCheck size={15} aria-hidden="true" /> Owner review
                    required
                  </div>
                </div>
              ) : (
                <div className="pr-outcome-card">
                  <span className="pr-outcome-icon">
                    <Clock3 size={24} aria-hidden="true" />
                  </span>
                  <span className="pr-status pr-status-pending">
                    Awaiting reassessment
                  </span>
                  <h4>
                    Change proposed.
                    <br />
                    Outcome still to be checked.
                  </h4>
                  <p>
                    Record the policy change, repeat the relevant assessment,
                    and review the resulting evidence.
                  </p>
                  <div className="pr-review-footer">
                    Verification status stays explicit.
                  </div>
                </div>
              )}
            </div>
            <div className="pr-investigation-footer">
              <span className="pr-caption-dot" /> Same scenario. Evidence
              carried through every step.
            </div>
          </div>
        </div>
        <div className="pr-story-bottom">
          <span>
            Explore the interface. Understand the reasoning. Keep the decision
            yours.
          </span>
          <a href="/demo">
            Walk through your use case{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
