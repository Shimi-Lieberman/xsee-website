"use client";

import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { Linkedin, Youtube } from "lucide-react";
import { Analytics } from "@/lib/analytics";

export default function Footer() {
  return (
    <footer className="sg-footer" data-nav-tone="light"
      style={{
        background: "#eef2f8",
        borderTop: "1px solid rgba(11,18,32,0.08)",
      }}
    >
      <div className="ft-grid max-w-6xl mx-auto w-full px-6 py-12 grid grid-cols-1 gap-10 footer-inner sm:grid-cols-2 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <BrandLogo href="/" tone="auto" height={36} tagline className="mb-5" />
          <p className="text-base leading-relaxed max-w-md mb-5 text-[#3A4658]">
            AWS attack-path assessment for lean security teams.
          </p>
          <Link
            href="/security"
            className="mb-4 inline-flex text-[13px] font-semibold text-[#3A4658] transition-colors hover:text-[#FF1B8D]"
          >
            Security →
          </Link>
        </div>

        <div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "var(--ft-muted, #566174)",
              marginBottom: "16px",
            }}
          >
            Product
          </div>
          {[
            { label: "Product", href: "/product" },
            { label: "Changelog", href: "/changelog" },
            { label: "Request assessment", href: "/free-scan" },
            { label: "Under attack?", href: "/under-attack" },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="block mb-2.5 text-[13px] text-[#3A4658] transition-colors hover:text-[#0b1220] max-sm:min-h-[44px] max-sm:flex max-sm:items-center"
              onClick={
                link.label === "Request assessment"
                  ? () => Analytics.ctaClicked("footer", "free_scan")
                  : undefined
              }
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "var(--ft-muted, #566174)",
              marginBottom: "16px",
            }}
          >
            Company
          </div>
          {[
            { label: "About", href: "/about" },
            { label: "Security", href: "/security" },
            { label: "Book a walkthrough", href: "/demo" },
            { label: "sales@xsee.io", href: "mailto:sales@xsee.io" },
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/company/xsee-cybersecurity/",
            },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              {...(link.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="block mb-2.5 text-[13px] text-[#3A4658] transition-colors hover:text-[#0b1220] max-sm:min-h-[44px] max-sm:flex max-sm:items-center"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "var(--ft-muted, #566174)",
              marginBottom: "16px",
            }}
          >
            Legal
          </div>
          {[
            { label: "Terms of Service", href: "/terms" },
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Refunds", href: "/refunds" },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="block mb-2.5 text-[13px] text-[#3A4658] transition-colors hover:text-[#0b1220] max-sm:min-h-[44px] max-sm:flex max-sm:items-center"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div
        className="ft-bottom px-6 py-5 max-w-6xl mx-auto w-full flex items-center justify-start flex-wrap gap-4 footer-inner"
        style={{ borderTop: "1px solid rgba(11,18,32,0.08)" }}
      >
        <div style={{ fontSize: "12px", color: "var(--ft-muted, #566174)" }}>
          © 2026 Xsee. All rights reserved.
        </div>
        <nav
          aria-label="Social media"
          className="ft-social-links flex items-center gap-1"
        >
          <a
            href="https://www.linkedin.com/company/xsee-cybersecurity/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Xsee on LinkedIn (opens in a new tab)"
            className="ft-social-link inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--brand-dim)] hover:text-[var(--color-primary-dark)]"
          >
            <Linkedin aria-hidden="true" focusable="false" size={20} />
          </a>
          <a
            href="https://www.youtube.com/@xseecybersecurity"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Xsee on YouTube (opens in a new tab)"
            className="ft-social-link inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--brand-dim)] hover:text-[var(--color-primary-dark)]"
          >
            <Youtube aria-hidden="true" focusable="false" size={20} />
          </a>
        </nav>
      </div>
    </footer>
  );
}
