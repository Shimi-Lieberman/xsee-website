import BrandLogo from "@/components/BrandLogo";

type SiteLogoProps = {
  /** Defaults to `/`. Homepage nav uses `/#top` for in-page anchor. */
  href?: string;
};

export default function SiteLogo({ href = "/" }: SiteLogoProps) {
  return <BrandLogo href={href} height={28} />;
}
