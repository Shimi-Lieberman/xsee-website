"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Play, ShieldCheck } from "lucide-react";
import { Analytics } from "@/lib/analytics";
import HeroPathArt from "./HeroPathArt";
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
            Xsee is a cloud attack validation platform for AWS. Connect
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
          <HeroPathArt />
          <button
            type="button"
            className="pr-tour-thumb"
            onClick={watch}
            aria-label="Watch the 42-second Xsee product concept demo"
            aria-haspopup="dialog"
          >
            <span className="pr-tour-image">
              <Image
                src="/videos/prism-attack-intelligence.jpg"
                alt=""
                width={160}
                height={100}
                sizes="120px"
              />
              <span className="pr-tour-play">
                <Play size={12} fill="currentColor" aria-hidden="true" />
              </span>
            </span>
            <span className="pr-tour-text">
              <strong>See the interface in the product tour</strong>
              <small>Concept interface, illustrative data</small>
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      <a href="#product-story" className="pr-story-link">
        Follow one connected story <ArrowRight size={15} aria-hidden="true" />
      </a>
      <FilmDialog open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
