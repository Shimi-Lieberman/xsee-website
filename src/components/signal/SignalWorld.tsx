"use client";
import { useId, useState } from "react";
import { ArrowRight, Focus, Layers3 } from "lucide-react";

const nodes = [
  { name: "Public workload", service: "LOAD BALANCER", icon: "Arch_Elastic-Load-Balancing_64.svg", status: "Observed", text: "An internet-facing listener. A starting point worth investigating.", x: 17, y: 56 },
  { name: "Deployment role", service: "IAM IDENTITY", icon: "Res_AWS-Identity-Access-Management_Role_48.svg", status: "Simulated", text: "A permission relationship, evaluated against policy. No action executed.", x: 50, y: 32 },
  { name: "Customer database", service: "AMAZON RDS", icon: "Arch_Amazon-RDS_64.svg", status: "Untested", text: "A potential destination. Runtime access has not been checked.", x: 83, y: 56 },
];
export default function SignalWorld() {
  const [selected, setSelected] = useState(0);
  const [focused, setFocused] = useState(false);
  const id = useId().replace(/:/g, "");
  const node = nodes[selected];
  return (
    <div className="sw-world" data-focused={focused}>
      <div className="sw-world-top"><span><i /> YOUR CLOUD, IN CONTEXT</span><span className="sw-sample">Illustrative AWS environment</span></div>
      <div className="sw-map" role="group" aria-label="Explore an illustrative cloud path">
        <svg viewBox="0 0 700 420" className="sw-terrain" aria-hidden="true">
          <defs><linearGradient id={`${id}-floor`} x2="1" y2="1"><stop stopColor="#fffaf5"/><stop offset="1" stopColor="#e5d6f2"/></linearGradient><linearGradient id={`${id}-line`}><stop stopColor="#d0006b"/><stop offset="1" stopColor="#e05aab"/></linearGradient></defs>
          <ellipse cx="350" cy="300" rx="300" ry="104" fill="#e4d4ed" opacity=".35" />
          <path d="M50 242 350 82 650 242 350 402Z" fill={`url(#${id}-floor)`} stroke="#fff" strokeWidth="2"/>
          <g stroke="#cdbcd7" strokeWidth="1" opacity=".55"><path d="m125 202 300 160m-225-200 300 160m-225-200 300 160M125 282 425 122M200 322 500 162M275 362 575 202"/></g>
          <g className="sw-background" fill="none" stroke="#bba5c8" strokeDasharray="3 7"><path d="M80 160Q170 55 350 130T625 145M110 235 170 340 350 385 580 290M350 130 350 385"/></g>
          <g className="sw-background" fill="#faf5fe" stroke="#d3c4df"><rect x="65" y="130" width="38" height="38" rx="10"/><rect x="155" y="320" width="34" height="34" rx="9"/><rect x="600" y="120" width="42" height="42" rx="11"/><rect x="565" y="280" width="32" height="32" rx="9"/><circle cx="350" cy="378" r="15"/></g>
          <path className="sw-route-shadow" d="M119 235C210 235 240 134 350 134S490 235 581 235"/>
          <path className="sw-route" d="M119 235C210 235 240 134 350 134" pathLength="1" stroke={`url(#${id}-line)`}/>
          <path className="sw-route sw-route--unknown" d="M350 134C460 134 490 235 581 235"/>
          <g key={`${selected}-${focused}`} className="sw-spark" fill="#d0006b"><circle cx={selected===0?119:selected===1?350:581} cy={selected===1?134:235} r="7"/><circle cx={selected===0?119:selected===1?350:581} cy={selected===1?134:235} r="18" fill="none" stroke="#d0006b" opacity=".3"/></g>
        </svg>
        <div className="sw-cloud-caption sw-background" aria-hidden="true">AWS / SAMPLE ESTATE</div>
        {nodes.map((n,i)=><button key={n.name} className="sw-node" data-active={selected===i} style={{left:`${n.x}%`,top:`${n.y}%`}} aria-pressed={selected===i} onClick={()=>{setSelected(i);setFocused(true);}} onKeyDown={e=>{if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;e.preventDefault();const next=(i+(e.key==="ArrowRight"?1:2))%3;setSelected(next);setFocused(true);const buttons=e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(".sw-node");buttons?.[next].focus();}}><span className="sw-node-tile">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={`/aws-icons/${n.icon}`} alt="" width="52" height="52"/></span><small>{n.service}</small><strong>{n.name}</strong></button>)}
        <span className="sw-orbit-label sw-background" aria-hidden="true">Connected context.<br/>A clearer next move.</span>
      </div>
      <div className="sw-world-bottom"><div className="sw-view-switch" aria-label="Diagram view"><button type="button" aria-pressed={!focused} onClick={()=>setFocused(false)}><Layers3 size={14}/> Context</button><button type="button" aria-pressed={focused} onClick={()=>setFocused(true)}><Focus size={14}/> Follow the path</button></div><span>SELECT A RESOURCE <ArrowRight size={13}/></span></div>
      <div className="sw-detail" aria-live="polite"><span data-status={node.status}>{node.status}</span><p key={selected}>{node.text}</p></div>
      <p className="sw-note">Synthetic example. Connections show context, not proven access.</p>
    </div>
  );
}
