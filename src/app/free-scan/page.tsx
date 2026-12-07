"use client";

import { useEffect, useRef, useState } from "react";
import { ShieldCheck } from "lucide-react";
import "../homepage.css";
import "../product/product.css";
import HomeNav from "@/components/homepage/HomeNav";
import SignalMotif from "@/components/signal/SignalMotif";
import { Analytics } from "@/lib/analytics";
import Footer from "@/components/Footer";
import SignalBridge from "@/components/SignalBridge";

export default function FreeScanPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const formStartedRef = useRef(false);

  useEffect(() => {
    Analytics.freeScanViewed();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/free-scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: formData.fullName,
          work_email: formData.email,
          company: formData.company,
          website: formData.website,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        Analytics.formSubmitted("free_scan");
        setStatus("success");
      } else {
        setStatus("error");
        setError(data.error ?? "Something went wrong. Please try again or email sales@xsee.io directly.");
      }
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again or email sales@xsee.io directly.");
    }
  }

  return (
    <div className="hp-page sg-site sg-free-scan xsee-product-page min-h-screen">
      <HomeNav />
      <main className="hp-page-main mx-auto w-full max-w-[100vw]">
        <section className="xp-hero" aria-labelledby="fs-title">
          <div className="xp-wrap sg-assessment-hero">
            <div>
            <p className="hp-eyebrow">Free AWS attack-path assessment</p>
            <h1 id="fs-title">Request your free AWS attack-path assessment.</h1>
            <p className="xp-lede">
              Tell us about your team. We agree scope and access with you first, then run the assessment and send a ranked report of connected paths and their evidence.
            </p>
            </div><SignalMotif variant="assessment" />
          </div>
        </section>

        <SignalBridge quiet />
        <section className="xp-section" aria-labelledby="fs-flow">
          <div className="xp-wrap">
            <div className="xp-head xp-head--split">
              <p className="hp-eyebrow">How it works</p>
              <h2 id="fs-flow">Three steps, with your team in control.</h2>
            </div>
            <ol className="fs-flow">
              {[
                { title: "Request", text: "Submit the short form below with your work details." },
                {
                  title: "Scope and access review",
                  text: "We go through scope and access with you directly. Secure onboarding details are shared with you privately, not on this page.",
                },
                { title: "Assessment and report", text: "Our team runs the assessment and sends you the ranked findings." },
              ].map(({ title, text }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <aside className="fs-note" aria-label="About assessment access">
              <h3>About assessment access</h3>
              <ul>
                <li>Access is read-only and no agents are installed in your AWS account.</li>
                <li>
                  Read-only access can include some data-read permissions (for example, reading S3 objects). If you need
                  a narrower scope, tell us during the scope review.
                </li>
                <li>Xsee does not apply changes in your account. Your team decides on and applies any fix.</li>
                <li>You can revoke access at any time.</li>
              </ul>
            </aside>
          </div>
        </section>

        <SignalBridge steps={["Connect", "Inspect"]} focus={1} />
        <section className="xp-band xp-band--navy free-scan-form-section" aria-label="Request form">
          <div className="container">
            <div className="form-box free-scan-form-box">
              <h3 className="form-title">Request Your Free Risk Assessment</h3>
              {status === "success" ? (
                <p className="free-scan-success">
                  Request received. We&apos;ll contact you to schedule the assessment.
                </p>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="form-fields"
                  onFocusCapture={() => {
                    if (!formStartedRef.current) {
                      formStartedRef.current = true;
                      Analytics.formStarted("free_scan");
                    }
                  }}
                >
                  <p className="free-scan-form-sub">We&apos;ll contact you to schedule the assessment.</p>
                  <div className="honeypot" aria-hidden="true">
                    <label htmlFor="freescan-website">Website</label>
                    <input
                      id="freescan-website"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="assessment-name">Name</label>
                    <input
                      type="text"
                      className="form-input"
                      id="assessment-name" placeholder="Alex Johnson"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="assessment-email">Work email</label>
                    <input
                      type="email"
                      className="form-input"
                      id="assessment-email" placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="assessment-company">Company</label>
                    <input
                      type="text"
                      className="form-input"
                      id="assessment-company" placeholder="Your company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      required
                    />
                  </div>
                  {status === "error" && error && (
                    <p className="text-sm" style={{ color: "var(--red)" }}>{error}</p>
                  )}
                  <button type="submit" disabled={status === "loading"} className="btn btn-primary btn-lg btn-shimmer free-scan-submit">
                    <span className="relative z-[2]">
                      {status === "loading" ? "Submitting..." : "Request an assessment"}
                    </span>
                  </button>
                  <div
                    className="mt-3 flex items-start justify-center gap-2 text-center"
                    style={{ fontSize: 13, color: "#444b5c", lineHeight: 1.5 }}
                  >
                    <ShieldCheck size={12} color="#0b5d36" className="mt-0.5 shrink-0" aria-hidden />
                    <span>You control access and can revoke it at any time.</span>
                  </div>
                  <p className="free-scan-note mt-4">
                    No commitment · Read-only access
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
