export const FILM_SRC = "/videos/xsee-product-tour-refined-v2.mp4";
export const FILM_POSTER = "/videos/xsee-prism-poster.jpg";
export const FILM_DURATION = 42.1;

export type FilmAct = {
  id: string;
  start: number;
  end: number;
  step: string;
  title: string;
  summary: string;
};

export const FILM_ACTS: FilmAct[] = [
  {
    id: "context",
    start: 0,
    end: 7.3,
    step: "Context",
    title: "Connected cloud context",
    summary:
      "Explore resources, identities and attack paths in the illustrative product view.",
  },
  {
    id: "paths",
    start: 7.3,
    end: 12.5,
    step: "Paths",
    title: "Trace the attack path",
    summary:
      "Follow the animated route through connected AWS resources. Illustrative data.",
  },
  {
    id: "evidence",
    start: 12.5,
    end: 18.05,
    step: "Evidence",
    title: "Follow the evidence",
    summary:
      "Inspect the evidence and conditions supporting the proposed attack path.",
  },
  {
    id: "decide",
    start: 18.05,
    end: 29.15,
    step: "Decide",
    title: "Review the proposed fix",
    summary:
      "Review the proposed action and compare containment options before deciding.",
  },
  {
    id: "track",
    start: 29.15,
    end: 36.6,
    step: "Track",
    title: "Track the action record",
    summary:
      "Follow the decision and verification status in the illustrative activity record.",
  },
  {
    id: "xsee",
    start: 36.6,
    end: 42.1,
    step: "Xsee",
    title: "Know your next move",
    summary: "See the risk. Know your next move.",
  },
];

export type FilmCaption = { start: number; end: number; text: string };

/** Narration alignment, including the 2.4-second branded intro offset. */
export const FILM_CAPTIONS: FilmCaption[] = [
  {
    start: 3.299,
    end: 4.01,
    text: "Meet Xsee.",
  },
  {
    start: 4.401,
    end: 6.75,
    text: "Explore cloud resources, identities,",
  },
  {
    start: 6.961,
    end: 9.179,
    text: "and attack paths in one connected view.",
  },
  {
    start: 12.199,
    end: 13.15,
    text: "Follow the evidence.",
  },
  {
    start: 19.58,
    end: 20.959,
    text: "Review the proposed fix.",
  },
  {
    start: 30.036,
    end: 31.38,
    text: "Track the journey from decision",
  },
  {
    start: 31.657,
    end: 32.55,
    text: "to verification.",
  },
  {
    start: 34.08,
    end: 35.406,
    text: "Clarity on what matters—",
  },
  {
    start: 35.48,
    end: 36.60,
    text: "and what to do next.",
  },
  {
    start: 36.64,
    end: 37.223,
    text: "Xsee.",
  },
  {
    start: 37.578,
    end: 38.25,
    text: "See the risk.",
  },
  {
    start: 38.474,
    end: 39.65,
    text: "Know your next move.",
  },
];

export function filmActAt(t: number) {
  return (
    FILM_ACTS.find((a) => t >= a.start && t < a.end) ??
    FILM_ACTS[FILM_ACTS.length - 1]
  );
}

export function filmCaptionAt(t: number) {
  return FILM_CAPTIONS.find((c) => t >= c.start && t < c.end);
}

export function formatFilmTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

const LOOP_BASE = "/videos";

export const LOOP_SOURCES = {
  desktop: `${LOOP_BASE}/xsee-prism-preview.mp4`,
  mobile: `${LOOP_BASE}/xsee-prism-preview-mobile.mp4`,
  posterDesktop: `${LOOP_BASE}/xsee-prism-poster.jpg`,
  posterMobile: `${LOOP_BASE}/xsee-prism-poster.jpg`,
};
