"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import { Analytics } from "@/lib/analytics";
import FilmDialog from "../film/FilmDialog";
import "../film/xsee-film.css";
import "./prism-home.css";

export default function PrismHero() {
  const [open, setOpen] = useState(false);
  const watch = () => {
    Analytics.ctaClicked("hero", "watch_prism_demo");
    setOpen(true);
  };
  return (
    <section
      id="top"
      className="pr-hero"
      aria-labelledby="pr-hero-title"
      data-nav-tone="dark"
    >
      <div className="pr-hero-glow" aria-hidden="true" />
      <div className="pr-hero-grid">
        <div className="pr-hero-copy">
          <p className="pr-kicker">
            <span /> Cloud Attack Validation Platform
          </p>
          <h1 id="pr-hero-title">
            See the path.
            <br />
            <span>
              Know your
              <br className="pr-title-break" /> next move.
            </span>
          </h1>
          <p className="pr-hero-description">
            XSee is a cloud attack validation platform for AWS. Connect
            exposures, inspect the evidence, decide what to fix first, and
            reassess after your team makes changes.
          </p>
          <div className="pr-hero-actions">
            <button
              type="button"
              className="pr-button pr-button-primary"
              onClick={watch}
              aria-haspopup="dialog"
            >
              <Play size={16} fill="currentColor" aria-hidden="true" /> Watch
              product tour <span>0:42</span>
            </button>
            <Link
              className="pr-button pr-button-secondary"
              href="/demo"
              onClick={() => Analytics.ctaClicked("hero", "book_walkthrough")}
            >
              Book a walkthrough <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="pr-hero-assurance">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>Read-only AWS assessment</span>
            <span>·</span>
            <span>Your team controls changes</span>
          </div>
        </div>
        <div id="experience" className="pr-product-stage">
          <div className="pr-product-topline">
            <span>
              <ScanLine size={14} aria-hidden="true" /> Inside XSee
            </span>
            <span>Illustrative product view</span>
          </div>
          <button
            type="button"
            className="pr-product-window"
            onClick={watch}
            aria-label="Watch the 42-second XSee product concept demo"
            aria-haspopup="dialog"
          >
            <Image
              src="/videos/prism-attack-intelligence.jpg"
              alt="XSee attack intelligence interface with a magenta sidebar and connected AWS resource paths"
              width={1600}
              height={1000}
              priority
              sizes="(max-width: 900px) 94vw, 58vw"
            />
            <span className="pr-product-play">
              <span>
                <Play size={18} fill="currentColor" aria-hidden="true" />
              </span>{" "}
              See how it connects <ArrowRight size={16} aria-hidden="true" />
            </span>
          </button>
          <div className="pr-product-caption">
            <span className="pr-caption-dot" /> Attack paths. Evidence.
            Decisions.
            <span className="pr-concept-label">
              Concept interface · illustrative data
            </span>
          </div>
        </div>
      </div>
      <a href="#product-story" className="pr-story-link">
        Follow one connected story <ArrowRight size={15} aria-hidden="true" />
      </a>
      <FilmDialog open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
