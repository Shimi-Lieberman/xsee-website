import { useId } from "react";

type Variant="about"|"security"|"demo"|"assessment"|"journal"|"incident";
/** Decorative brand illustration. No customer information or product results. */
export default function SignalMotif({variant="about"}:{variant?:Variant}) {
 const id=useId().replace(/:/g,"");
 return <div className={`sg-motif sg-motif--${variant}`} aria-hidden="true"><svg viewBox="0 0 560 330" fill="none" focusable="false"><defs><linearGradient id={`${id}-tile`} x1="120" y1="60" x2="400" y2="300" gradientUnits="userSpaceOnUse"><stop stopColor="#fffaf7"/><stop offset="1" stopColor="#e1cdeb"/></linearGradient><linearGradient id={`${id}-signal`} x1="50" y1="200" x2="510" y2="140" gradientUnits="userSpaceOnUse"><stop stopColor="#f4c6df"/><stop offset=".5" stopColor="#bf0065"/><stop offset="1" stopColor="#df9bcf"/></linearGradient></defs>
 <ellipse cx="280" cy="255" rx="204" ry="50" fill="#ccb3da" opacity=".18"/>
 <path d="m72 210 208-112 208 112-208 112Z" fill={`url(#${id}-tile)`} stroke="#fff" strokeWidth="2"/>
 <g stroke="#d9c7e0" opacity=".6"><path d="m140 173 208 112m-139-149 208 112M140 247 348 135m-139 149 208-112"/></g>
 <path className="sg-motif-trail" d="M20 246C130 246 130 190 220 190S385 120 538 120" stroke={`url(#${id}-signal)`} strokeWidth="5" strokeLinecap="round"/>
 <rect x="206" y="64" width="148" height="148" rx="38" fill="#bda0ce" opacity=".45" transform="translate(0 8)"/>
 <rect x="206" y="64" width="148" height="148" rx="38" fill={`url(#${id}-tile)`} stroke="#fff" strokeWidth="2"/>
 {variant==="security"||variant==="incident"?<g stroke="#ae0061" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m280 96 36 14v27c0 26-17 43-36 51-19-8-36-25-36-51v-27Z"/><circle cx="280" cy="135" r="8"/><path d="M280 143v16"/></g>:variant==="demo"?<g stroke="#ae0061" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect x="242" y="104" width="76" height="66" rx="10"/><path d="M242 122h76m-54 28 13-10 13 10-13 10Z"/><circle cx="252" cy="113" r="1" fill="#ae0061"/><circle cx="260" cy="113" r="1" fill="#ae0061"/></g>:variant==="journal"?<g stroke="#ae0061" strokeWidth="3" strokeLinecap="round"><path d="M264 103v73m14-59h30m-30 29h20m-20 29h30"/><circle cx="253" cy="117" r="5"/><circle cx="253" cy="146" r="5"/><circle cx="253" cy="175" r="5"/></g>:variant==="assessment"?<g stroke="#ae0061" strokeWidth="3" strokeLinecap="round"><circle cx="273" cy="134" r="25"/><path d="m291 152 20 20m-51-39 9 9 17-19"/></g>:<g transform="translate(249 105) scale(1.24)" fill="#bd0063"><path d="M0 0H49.425V49.424L45.105 43.1V4.321H4.321V45.106H12.331L20.062 33.786L22.745 37.733L14.759 49.424H0Z M27.757 45.106H36.169L25.102 28.622L35.96 12.726L39.733 15.105L30.087 29.226L43.941 49.425H34.9Z M12.252 12.059L18.68 15.104L22.255 20.374L20.107 23.479Z"/></g>}
 <g stroke="#c8b3d4" fill="#faf5fc"><rect x="80" y="150" width="42" height="42" rx="12"/><rect x="426" y="157" width="36" height="36" rx="10"/><circle cx="399" cy="74" r="15"/></g><circle className="sg-motif-dot" cx="398" cy="136" r="7" fill="#c30069"/><circle cx="398" cy="136" r="18" stroke="#c30069" opacity=".2"/>
 </svg></div>;
}
