"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Analytics } from "@/lib/analytics";
import { DEMO_HREF, LOGIN_URL, NAV_LINKS } from "@/lib/navigation";

export default function HomeNav({ initialDark = false }: { initialDark?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkTone, setDarkTone] = useState(initialDark);
  const dark = darkTone && !menuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const probe = 64;
      const dark = Array.from(
        document.querySelectorAll("[data-nav-tone='dark']"),
      ).some((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top <= probe && rect.bottom >= probe;
      });
      setDarkTone(dark);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when resizing up to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Dismiss the mobile menu with Escape, and lock background scroll while it is open
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className="v2-polish fixed inset-x-0 z-50 transition-all duration-300"
        style={{
          top: 0,
          backdropFilter:
            scrolled || menuOpen ? "saturate(160%) blur(14px)" : "none",
          WebkitBackdropFilter:
            scrolled || menuOpen ? "saturate(160%) blur(14px)" : "none",
          // When the mobile panel is open the bar must be opaque so it reads as one surface with it.
          background: menuOpen
            ? "#FAFBFC"
            : scrolled
              ? dark
                ? "rgba(5, 7, 12, 0.78)"
                : "rgba(250, 251, 252, 0.9)"
              : "transparent",
          borderBottom:
            scrolled && !menuOpen
              ? dark
                ? "1px solid rgba(255, 255, 255, 0.06)"
                : "1px solid rgba(11, 18, 32, 0.08)"
              : "1px solid transparent",
          boxShadow:
            !dark && (scrolled || menuOpen)
              ? "0 4px 24px rgba(11, 18, 32, 0.06)"
              : "none",
        }}
        data-tone={dark ? "dark" : "light"}
      >
        <div className="mx-auto box-border flex h-[64px] max-w-[1400px] items-center justify-between gap-3 px-6 max-[420px]:px-4 lg:px-10">
          <Link
            href="/#top"
            className="inline-flex shrink-0 items-center gap-2 rounded-md"
            aria-label="XSEE home"
          >
            <Image
              src="/logo-symbol-only.svg"
              width={30}
              height={30}
              alt=""
              priority
              className="h-[30px] w-[30px] shrink-0"
            />
            <span
              className="text-[23px] font-semibold leading-none tracking-[-0.045em]"
              style={{ color: dark ? "#f7f3fb" : "#2d2539" }}
            >
              Xsee
            </span>
          </Link>

          <nav
            className="hidden items-center gap-4 md:flex lg:gap-9"
            aria-label="Primary"
          >
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-[13.5px] text-[var(--v2-ink2)] transition-colors duration-200 hover:text-[var(--v2-ink)]"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href={LOGIN_URL}
              className="hidden whitespace-nowrap px-3 py-2 text-[13px] text-[var(--v2-ink2)] transition-colors duration-200 hover:text-[var(--v2-ink)] lg:inline-flex"
            >
              Sign in
            </Link>
            <Link
              href={DEMO_HREF}
              className="btn-pink inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium text-white max-[420px]:px-3 max-[420px]:text-[12px]"
              onClick={() => Analytics.ctaClicked("nav", "request_demo")}
            >
              <span>Book a walkthrough</span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 max-[360px]:hidden"
                aria-hidden
              />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--v2-line)] text-[var(--v2-ink)] transition-colors duration-200 md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden />
              ) : (
                <Menu className="h-5 w-5" aria-hidden />
              )}
            </button>
          </div>
        </div>

        {/* Mobile slide-down panel */}
        <div
          id="mobile-nav-panel"
          className="overflow-hidden border-[var(--v2-line)] transition-[max-height,opacity] duration-300 ease-out md:hidden"
          style={{
            maxHeight: menuOpen ? 400 : 0,
            opacity: menuOpen ? 1 : 0,
            borderTopWidth: menuOpen ? 1 : 0,
            // Fully opaque: a translucent panel let hero content show through the links.
            background: "#FFFFFF",
            boxShadow: menuOpen ? "0 12px 28px rgba(11, 18, 32, 0.08)" : "none",
          }}
        >
          <nav
            className="mx-auto flex max-w-[1400px] flex-col gap-1 px-6 py-4"
            aria-label="Mobile"
          >
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-[15px] text-[var(--v2-ink2)] transition-colors duration-200 hover:bg-[var(--v2-line)] hover:text-[var(--v2-ink)]"
              >
                {label}
              </Link>
            ))}
            <Link
              href={LOGIN_URL}
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-lg border-t border-[var(--v2-line)] px-3 pb-3 pt-4 text-[15px] text-[var(--v2-ink2)] transition-colors duration-200 hover:text-[var(--v2-ink)]"
            >
              Sign in
            </Link>
          </nav>
        </div>
      </header>
      <div className="h-[64px] shrink-0" aria-hidden />
    </>
  );
}
