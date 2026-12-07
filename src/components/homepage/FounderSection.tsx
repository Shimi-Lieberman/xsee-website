import "./founder-section.css";
import FounderPlayer from "./FounderPlayer";

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="xsee-founder-section"
      aria-labelledby="xsee-founder-heading"
    >
      <div className="xsee-founder-inner">
        <div className="xsee-founder-intro">
          <div className="xsee-founder-copy">
            <p className="xsee-founder-eyebrow">A message from our founder</p>
            <h2 id="xsee-founder-heading">Cloud security should be proven, not assumed.</h2>
            <p className="xsee-founder-description">
              Shimi Lieberman, Founder of Xsee, believes cloud security should be evidence-led:
              connect real exposures to clear action, then verify each fix.
            </p>
          </div>
          <div className="xsee-founder-identity">
            <span>Founder of <span className="brand-name">Xsee</span></span>
            <strong>Shimi Lieberman</strong>
          </div>
        </div>

        <figure className="xsee-founder-film">
          <FounderPlayer />
          <figcaption>
            <span>Shimi Lieberman</span>
            <span>Founder of <span className="brand-name">Xsee</span></span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
