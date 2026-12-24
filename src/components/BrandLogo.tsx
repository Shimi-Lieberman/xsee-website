import Link from "next/link";

type BrandLogoProps = {
  href?: string;
  tone?: "light" | "dark" | "auto";
  /** Rendered height of the lockup in px. */
  height?: number;
  tagline?: boolean;
  className?: string;
};

/** Single source of truth for the Xsee lockup: symbol + outlined wordmark, no tile or border. */
export default function BrandLogo({
  href = "/",
  tone = "light",
  height = 28,
  tagline = false,
  className = "",
}: BrandLogoProps) {
  const src = tone === "dark" ? "/brand/xsee-logo-dark.svg" : "/brand/xsee-logo.svg";
  return (
    <Link
      href={href}
      aria-label="Xsee home"
      className={`inline-flex flex-col items-start gap-2 rounded-md ${className}`}
    >
      {tone === "auto" ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="brand-on-light" src="/brand/xsee-logo.svg" alt="Xsee" style={{ height, width: "auto" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="brand-on-dark" src="/brand/xsee-logo-dark.svg" alt="" aria-hidden="true" style={{ height, width: "auto" }} />
        </>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="Xsee" height={height} width={Math.round(height * 3.1)} style={{ height, width: "auto" }} />
      )}
      {tagline && (
        <span className={`text-[14px] leading-snug ${tone === "dark" ? "text-[#aab2c5]" : "text-[#4a5568]"}`}>
          Trust nothing. Prove everything.
        </span>
      )}
    </Link>
  );
}
