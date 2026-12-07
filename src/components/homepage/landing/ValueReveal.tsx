"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
 * Plays the illustration's one-shot entrance when it scrolls into view.
 * Content stays fully visible unless JS is running and reduced motion is not requested.
 */
export default function ValueReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    el.dataset.motion = "armed";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("is-in");
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="lp-vx-art" aria-hidden="true">
      {children}
    </div>
  );
}
