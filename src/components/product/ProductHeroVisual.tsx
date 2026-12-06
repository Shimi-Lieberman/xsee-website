const STEPS = [
  { kind: "obs", label: "Observed", title: "Public-facing load balancer", detail: "Listener open to the internet" },
  { kind: "sim", label: "Simulated", title: "Application role", detail: "Policy allows a broader role to be assumed" },
  { kind: "unt", label: "Untested", title: "Customer data store", detail: "Access not evaluated, no result implied" },
  { kind: "team", label: "Your team", title: "Decide and apply the change", detail: "XSee does not change your account" },
] as const;

export default function ProductHeroVisual() {
  return (
    <figure className="pv" aria-label="Illustrative evidence path with labeled steps">
      <div className="pv-panel">
        <div className="pv-top">
          <span className="pv-top-title">Path review</span>
          <span className="pv-top-note">Illustrative example</span>
        </div>
        <ol className="pv-steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className={`pv-step pv-step--${s.kind}`} style={{ ["--i" as string]: i }}>
              <span className="pv-dot" aria-hidden="true" />
              <div className="pv-card">
                <div className="pv-card-head">
                  <b>{s.title}</b>
                  <em>{s.label}</em>
                </div>
                <p>{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <dl className="pv-legend">
          <div><dt className="pv-k pv-k--obs">Observed</dt><dd>Read from configuration</dd></div>
          <div><dt className="pv-k pv-k--sim">Simulated</dt><dd>Evaluated against policy</dd></div>
          <div><dt className="pv-k pv-k--unt">Untested</dt><dd>No result implied</dd></div>
        </dl>
      </div>
      <figcaption className="pv-caption">Concept visual with sample resources. Not customer data.</figcaption>
    </figure>
  );
}
