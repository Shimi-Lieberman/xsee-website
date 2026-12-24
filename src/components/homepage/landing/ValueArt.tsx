import type { CSSProperties, ReactNode } from "react";

const INK = "#0B1220";
const MAGENTA = "#D4006E";
const SURFACE = "rgba(255,255,255,0.78)";
const BLUSH = "rgba(255,27,141,0.10)";

const ICON = {
  elb: "/aws-icons/Arch_Elastic-Load-Balancing_64.svg",
  lambda: "/aws-icons/Arch_AWS-Lambda_64.svg",
  rds: "/aws-icons/Arch_Amazon-RDS_64.svg",
  role: "/aws-icons/Res_AWS-Identity-Access-Management_Role_48.svg",
} as const;

function delay(seconds: number): CSSProperties {
  return { ["--d" as string]: `${seconds}s` } as CSSProperties;
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 360 260" role="presentation" focusable="false" className="lp-vx-svg">
      <rect x="6" y="6" width="348" height="248" rx="28" fill={BLUSH} />
      {children}
    </svg>
  );
}

/* Official AWS Architecture Icon, drawn unmodified. See public/aws-icons/ATTRIBUTION.md. */
function AwsIcon({ src, x, y, size, d, opacity }: { src: string; x: number; y: number; size: number; d: number; opacity?: number }) {
  return (
    <g className="vx-pop" style={delay(d)} opacity={opacity}>
      <image href={src} x={x} y={y} width={size} height={size} />
    </g>
  );
}

/* Aperture ring: Xsee's open-iris geometry, drawn as a broken circle with a centre dot. */
function Aperture({ cx, cy, r, d }: { cx: number; cy: number; r: number; d: number }) {
  return (
    <g className="vx-pop" style={delay(d)}>
      <circle cx={cx} cy={cy} r={r} fill={SURFACE} stroke={INK} strokeWidth="2.5" strokeDasharray={`${r * 3.6} ${r * 0.9}`} strokeLinecap="round" />
      <circle className="vx-pulse" style={delay(d + 0.4)} cx={cx} cy={cy} r={r * 0.32} fill={MAGENTA} />
    </g>
  );
}

export function ConnectedArt() {
  return (
    <Frame>
      {/* separate exposures, joined by one reachable path */}
      <path className="vx-draw" style={delay(0.1)} pathLength={1} d="M86 188 C 120 188, 130 120, 176 120 S 250 70, 292 70" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path className="vx-draw" style={delay(1)} pathLength={1} d="M176 120 S 250 70, 292 70" fill="none" stroke={MAGENTA} strokeWidth="4" strokeLinecap="round" />
      <AwsIcon src={ICON.elb} x={38} y={164} size={48} d={0} />
      <AwsIcon src={ICON.lambda} x={152} y={96} size={48} d={0.5} />
      <Aperture cx={292} cy={70} r={26} d={1.5} />
      {/* an unconnected neighbour, left out of the path */}
      <g className="vx-pop" style={delay(1.7)}>
        <rect x="222" y="170" width="56" height="44" rx="10" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="4 6" strokeLinecap="round" />
        <image href={ICON.rds} x="232" y="176" width="36" height="36" opacity="0.6" />
      </g>
    </Frame>
  );
}

export function EvidenceArt() {
  return (
    <Frame>
      {/* an evidence record, with one line clearly marked as a gap */}
      <rect className="vx-pop" style={delay(0)} x="64" y="46" width="232" height="168" rx="18" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      <AwsIcon src={ICON.role} x={78} y={62} size={32} d={0.3} />
      <path className="vx-draw" style={delay(0.4)} pathLength={1} d="M120 78h92" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <circle className="vx-pop" style={delay(0.6)} cx="94" cy="114" r="9" fill="none" stroke={INK} strokeWidth="2.5" />
      <path className="vx-draw" style={delay(0.7)} pathLength={1} d="M120 114h116" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <g className="vx-pop" style={delay(1)}>
        <circle cx="94" cy="150" r="9" fill="none" stroke={MAGENTA} strokeWidth="2.5" strokeDasharray="3 4" />
        <path d="M120 150h60" stroke={MAGENTA} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 7" />
      </g>
      <g className="vx-pop" style={delay(1.2)}>
        <rect x="116" y="176" width="72" height="22" rx="11" fill="none" stroke={MAGENTA} strokeWidth="2" />
        <path d="M130 187h44" stroke={MAGENTA} strokeWidth="2.5" strokeLinecap="round" />
      </g>
      {/* lens over the record */}
      <g className="vx-pop" style={delay(1.4)}>
        <Aperture cx={262} cy={156} r={34} d={0} />
        <path d="M286 180l22 22" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

export function ReassessArt() {
  return (
    <Frame>
      {/* the same path before and after a team's fix */}
      <path className="vx-draw" style={delay(0.1)} pathLength={1} d="M48 92h74" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M146 92h30" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 8" />
      <rect x="40" y="76" width="16" height="32" rx="8" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      <rect x="176" y="76" width="16" height="32" rx="8" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      <path className="vx-draw" style={delay(0.7)} pathLength={1} d="M122 82l24 20" stroke={MAGENTA} strokeWidth="3.5" strokeLinecap="round" />
      <path className="vx-draw" style={delay(0.9)} pathLength={1} d="M146 82l-24 20" stroke={MAGENTA} strokeWidth="3.5" strokeLinecap="round" />
      {/* the assessment loops back around */}
      <path className="vx-draw" style={delay(1.1)} pathLength={1} d="M244 92c34 0 52 18 52 44s-24 48-60 48c-52 0-98-8-130-8" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path className="vx-pop" style={delay(2)} d="M118 176l18 8-8 18" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M244 92h-52" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <Aperture cx={96} cy={184} r={28} d={2} />
      <g className="vx-pop" style={delay(1.4)}>
        <rect x="236" y="118" width="64" height="34" rx="12" fill={SURFACE} stroke={MAGENTA} strokeWidth="2.5" />
        <path d="M250 135h36" stroke={MAGENTA} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </Frame>
  );
}
