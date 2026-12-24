export const FILM_SRC = "/videos/xsee-product-tour-v3.mp4";
export const FILM_POSTER = "/videos/xsee-product-tour-v3-poster.jpg";
export const FILM_DURATION = 38.4;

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
    end: 7.68,
    step: "Context",
    title: "Start with what matters most",
    summary:
      "See the attack path that matters most in the illustrative product view.",
  },
  {
    id: "paths",
    start: 7.68,
    end: 13.44,
    step: "Paths",
    title: "Trace the attack path",
    summary:
      "Follow one line from the internet to a sample bucket. Illustrative data.",
  },
  {
    id: "evidence",
    start: 13.44,
    end: 19.2,
    step: "Evidence",
    title: "Follow the evidence",
    summary:
      "See the evidence behind a step, and what one fix would close. Illustrative data.",
  },
  {
    id: "decide",
    start: 19.2,
    end: 24,
    step: "Decide",
    title: "Review the proposed fix",
    summary:
      "Review the proposed fix, what it could break and the options before deciding.",
  },
  {
    id: "track",
    start: 24,
    end: 30.72,
    step: "Track",
    title: "Track the action record",
    summary:
      "Follow the decision and the second check in the illustrative record.",
  },
  {
    id: "xsee",
    start: 30.72,
    end: 38.4,
    step: "Xsee",
    title: "Know your next move",
    summary:
      "See the risk. Know your next move.",
  },
];

export type FilmCaption = { start: number; end: number; text: string };

/** Narration alignment, in seconds from the start of the film. */
export const FILM_CAPTIONS: FilmCaption[] = [
  {
    start: 0.8,
    end: 2.05,
    text: "Meet Xsee.",
  },
  {
    start: 4.08,
    end: 6.83,
    text: "Start with the attack path that matters most.",
  },
  {
    start: 8.15,
    end: 11.16,
    text: "Follow one line, from the internet to your data.",
  },
  {
    start: 13.05,
    end: 15.03,
    text: "Every step shows its evidence.",
  },
  {
    start: 15.18,
    end: 17.32,
    text: "And see what one fix would close.",
  },
  {
    start: 19.45,
    end: 22.75,
    text: "Review the fix, and what it could break, before you decide.",
  },
  {
    start: 24.2,
    end: 26.88,
    text: "Once you approve, the path is checked again,",
  },
  {
    start: 27.05,
    end: 28.94,
    text: "and the result goes on record.",
  },
  {
    start: 31.17,
    end: 32.1,
    text: "Xsee.",
  },
  {
    start: 32.16,
    end: 33.2,
    text: "See the risk.",
  },
  {
    start: 33.22,
    end: 34.22,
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
