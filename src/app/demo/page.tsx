import type { Metadata } from "next";
import { pageMetadata } from "@/lib/pageMetadata";
import "../homepage.css";
import "./demo.css";
import HomeNav from "@/components/homepage/HomeNav";
import SignalMotif from "@/components/signal/SignalMotif";
import Footer from "@/components/Footer";
import DemoRequestForm, { type RequestType } from "@/components/DemoRequestForm";
import { PILOT_STAGES } from "@/components/homepage/PilotSection";

export const metadata: Metadata = pageMetadata({
  title: "Book a walkthrough — Xsee",
  description:
    "Book a walkthrough of Xsee's AWS attack-path assessment, or discuss a focused pilot with your team.",
  path: "/demo",
});

export default async function DemoPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const requestType: RequestType = type === "pilot" ? "pilot" : "demo";
  const isPilot = requestType === "pilot";

  return (
    <div className="hp-page sg-site sg-demo xsee-demo-page min-h-screen">
      <HomeNav />
      <main className="hp-page-main mx-auto w-full max-w-[100vw]">
        <section className="xsee-request-section" aria-labelledby="request-title">
          <div className="hp-container xsee-request-layout">
            <div className="xsee-request-copy">
              <p className="hp-eyebrow">{isPilot ? "Enterprise pilot" : "Book a walkthrough"}</p>
              <h1 id="request-title">
                {isPilot ? "Evaluate Xsee in your AWS environment." : "Book a walkthrough of Xsee."}
              </h1>
              <p>
                {isPilot
                  ? "Tell us what your team wants to validate. We'll use it to start the scoping conversation."
                  : "Tell us about your team and the AWS questions you want answered. The Xsee team follows up by email."}
              </p>
              <SignalMotif variant="demo" />
              {isPilot ? (
                <ol className="xsee-request-stages">
                  {PILOT_STAGES.map((stage, index) => (
                    <li key={stage}>
                      <span aria-hidden>{index + 1}</span>
                      {stage}
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="xsee-request-expect">
                  <h2>What the walkthrough covers</h2>
                  <ul>
                    <li>How Xsee connects AWS exposures into attack paths.</li>
                    <li>How evidence is labeled as observed, simulated or untested.</li>
                    <li>How your team decides on changes and reassesses afterward.</li>
                    <li>Your questions on access, scope and data handling.</li>
                  </ul>
                  <h2>After you submit</h2>
                  <p>
                    The Xsee team replies by email to arrange the walkthrough. Submitting the form does not require
                    you to connect an AWS account.
                  </p>
                </div>
              )}
            </div>
            <DemoRequestForm requestType={requestType} />
          </div>
        </section>
        <Footer />
      </main>
    </div>
  );
}
