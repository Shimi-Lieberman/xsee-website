"use client";

import { Analytics } from "@/lib/analytics";
import PathCta from "@/components/journey/PathCta";

export default function ClosingInvite() {
  return (
    <PathCta
      id="journey-close"
      headingId="lp-closing-title"
      lede="A private walkthrough, scoped to the questions your team is asking."
      exploreHref="#product-story"
      exploreLabel="Explore the sample path"
      onPrimary={() => Analytics.ctaClicked("closing", "request_demo")}
    />
  );
}
