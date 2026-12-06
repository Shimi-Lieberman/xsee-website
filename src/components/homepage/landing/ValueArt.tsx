const INK = "#0B1220";
const MAGENTA = "#D4006E";
const SURFACE = "rgba(255,255,255,0.78)";
const BLUSH = "rgba(255,27,141,0.10)";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 360 260" role="presentation" focusable="false" className="lp-vx-svg">
      <rect x="6" y="6" width="348" height="248" rx="28" fill={BLUSH} />
      {children}
    </svg>
  );
}

/* Aperture ring: Xsee's open-iris geometry, drawn as a broken circle with a centre dot. */
function Aperture({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={SURFACE} stroke={INK} strokeWidth="2.5" strokeDasharray={`${r * 3.6} ${r * 0.9}`} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={r * 0.32} fill={MAGENTA} />
    </g>
  );
}

export function ConnectedArt() {
  return (
    <Frame>
      {/* three separate exposures, joined by one reachable path */}
      <path d="M70 188 C 120 188, 120 120, 176 120 S 250 70, 292 70" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M176 120 S 250 70, 292 70" fill="none" stroke={MAGENTA} strokeWidth="4" strokeLinecap="round" />
      <rect x="38" y="164" width="64" height="48" rx="12" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      <path d="M52 182h24M52 194h36" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <rect x="148" y="96" width="56" height="48" rx="12" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      <path d="M162 114h20M162 126h28" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <Aperture cx={292} cy={70} r={26} />
      {/* an unconnected neighbour, left out of the path */}
      <rect x="222" y="170" width="52" height="40" rx="10" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="4 6" strokeLinecap="round" />
    </Frame>
  );
}

export function EvidenceArt() {
  return (
    <Frame>
      {/* an evidence record, with one line clearly marked as a gap */}
      <rect x="64" y="46" width="232" height="168" rx="18" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      <circle cx="94" cy="78" r="9" fill="none" stroke={INK} strokeWidth="2.5" />
      <path d="M116 78h96" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="94" cy="114" r="9" fill="none" stroke={INK} strokeWidth="2.5" />
      <path d="M116 114h120" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="94" cy="150" r="9" fill="none" stroke={MAGENTA} strokeWidth="2.5" strokeDasharray="3 4" />
      <path d="M116 150h64" stroke={MAGENTA} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 7" />
      <rect x="116" y="176" width="72" height="22" rx="11" fill="none" stroke={MAGENTA} strokeWidth="2" />
      <path d="M130 187h44" stroke={MAGENTA} strokeWidth="2.5" strokeLinecap="round" />
      {/* lens over the record */}
      <Aperture cx={262} cy={156} r={34} />
      <path d="M286 180l22 22" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </Frame>
  );
}

export function ReassessArt() {
  return (
    <Frame>
      {/* the same path before and after a team's fix */}
      <path d="M48 92h74" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M146 92h30" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 8" />
      <rect x="40" y="76" width="16" height="32" rx="8" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      <rect x="176" y="76" width="16" height="32" rx="8" fill={SURFACE} stroke={INK} strokeWidth="2.5" />
      <path d="M122 82l24 20M146 82l-24 20" stroke={MAGENTA} strokeWidth="3.5" strokeLinecap="round" />
      {/* the assessment loops back around */}
      <path d="M244 92c34 0 52 18 52 44s-24 48-60 48c-52 0-98-8-130-8" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M118 176l18 8-8 18" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M244 92h-52" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <Aperture cx={96} cy={184} r={28} />
      <rect x="236" y="118" width="64" height="34" rx="12" fill={SURFACE} stroke={MAGENTA} strokeWidth="2.5" />
      <path d="M250 135h36" stroke={MAGENTA} strokeWidth="2.5" strokeLinecap="round" />
    </Frame>
  );
}
