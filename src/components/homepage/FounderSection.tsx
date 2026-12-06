import "./founder-section.css";

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="xsee-founder-section"
      aria-labelledby="xsee-founder-heading"
      data-nav-tone="dark"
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
          <video
            className="xsee-founder-video"
            controls
            playsInline
            preload="none"
            poster="/videos/xsee-founder-poster.jpg"
            width={910}
            height={512}
            aria-label="Shimi Lieberman, Founder of Xsee, shares the vision for evidence-led cloud security"
          >
            <source src="/videos/xsee-founder-intro.mp4" type="video/mp4" />
            Your browser does not support HTML video. You can also download the video at{" "}
            <a href="/videos/xsee-founder-intro.mp4">this link</a>.
          </video>
          <figcaption>
            <span>Shimi Lieberman</span>
            <span>Founder of <span className="brand-name">Xsee</span></span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
