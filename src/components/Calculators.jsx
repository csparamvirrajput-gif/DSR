
import React, { useMemo, useState } from "react";

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

const fvLumpsum = (P, r, yrs) => P * Math.pow(1 + r, yrs);
const fvSIP = (mAmt, r, yrs) => {
  const rm = r / 12, n = yrs * 12;
  return mAmt * ((Math.pow(1 + rm, n) - 1) * (1 + rm) / rm);
};
const reqSIPForGoal = (goal, r, yrs) => {
  const rm = r / 12, n = yrs * 12;
  const factor = ((Math.pow(1 + rm, n) - 1) * (1 + rm) / rm);
  return goal / factor;
};
const fvStepUpSIP = (base, stepPct, r, yrs) => {
  const rm = r / 12, n = yrs * 12;
  let fv = 0;
  for (let m = 1; m <= n; m++) {
    const yearIndex = Math.floor((m - 1) / 12);
    const amt = base * Math.pow(1 + stepPct, yearIndex);
    const monthsRemain = n - m + 1;
    fv += amt * Math.pow(1 + rm, monthsRemain);
  }
  return fv;
};

function MiniChart({ data, maxY }) {
  const w = 920, h = 260, pad = 40;
  const xs = (i) => pad + (i * (w - 2 * pad)) / (data.length - 1);
  const ys = (v) => h - pad - (v * (h - 2 * pad)) / maxY;

  const path = data.map((v, i) => `${i ? "L" : "M"} ${xs(i)} ${ys(v)}`).join(" ");
  const area = `M ${xs(0)} ${ys(0)} L ${xs(0)} ${ys(data[0])} ` +
    data.map((v, i) => `L ${xs(i)} ${ys(v)}`).join(" ") +
    ` L ${xs(data.length - 1)} ${ys(0)} Z`;

  return (
    <svg className="calc-svg" viewBox={`0 0 ${w} ${h}`}>
      {[0,0.25,0.5,0.75,1].map((t,i)=>(
        <line key={i} x1={pad} x2={w-pad} y1={pad+t*(h-2*pad)} y2={pad+t*(h-2*pad)} stroke="#e9eff5"/>
      ))}
      <path d={area} fill="rgba(45,138,176,0.12)"/>
      <path d={path} stroke="#2d8ab0" strokeWidth="3" fill="none"/>
      {data.map((_, i) => (
        <text key={i} x={xs(i)} y={h-8} textAnchor="middle" fontSize="12" fill="#5e7a95">{i}Y</text>
      ))}
    </svg>
  );
}

function Row({ label, value, control }){
  return (
    <div className="calc-row">
      <div className="calc-label">{label}</div>
      <div className="calc-value">{value}</div>
      <div className="calc-ctrl">{control}</div>
    </div>
  );
}

export default function Calculators(){
  const [tab, setTab] = useState("SIP");
  const [amt, setAmt] = useState(10000);
  const [yrs, setYrs] = useState(5);
  const [ret, setRet] = useState(12);
  const [step, setStep] = useState(10);

  const r = clamp(ret, 1, 24)/100;
  const years = clamp(yrs, 1, 40);

  const {points,max} = useMemo(()=>{
    const arr=[];
    for(let y=0;y<=years;y++){
      if(tab==="SIP") arr.push(fvSIP(amt,r,y));
      else if(tab==="Goal") arr.push(fvSIP(reqSIPForGoal(50_00_000,r,years),r,y));
      else if(tab==="Step") arr.push(fvStepUpSIP(amt, step/100, r, y));
      else arr.push(fvLumpsum(amt,r,y));
    }
    return {points:arr, max:Math.max(...arr)*1.1 || 1};
  },[tab,amt,r,years,step]);

  const est = useMemo(()=>{
    if(tab==="SIP") return fvSIP(amt,r,years);
    if(tab==="Goal") return fvSIP(reqSIPForGoal(50_00_000,r,years),r,years);
    if(tab==="Step") return fvStepUpSIP(amt, step/100, r, years);
    return fvLumpsum(amt,r,years);
  },[tab,amt,r,years,step]);

  return (
    <section id="calculators" className="calc-wrap">
      <h2>Calculators</h2>
      <div className="calc-tabs">
        <button className={tab==="SIP"?"is-active":""} onClick={()=>setTab("SIP")}>SIP</button>
        <button className={tab==="Goal"?"is-active":""} onClick={()=>setTab("Goal")}>Goal→SIP</button>
        <button className={tab==="Step"?"is-active":""} onClick={()=>setTab("Step")}>Step-up SIP</button>
        <button className={tab==="Lump"?"is-active":""} onClick={()=>setTab("Lump")}>Lumpsum</button>
      </div>

      <div className="calc-card">
        <Row
          label={tab==="Lump"?"Lumpsum Amount":tab==="Goal"?"Target (example)":"Monthly Investment"}
          value={tab==="Goal"?"₹50,00,000":inr(amt)}
          control={tab==="Goal"?<div className="muted">Change example later</div>:
            <input type="range"
              min={tab==="Lump"?100000:1000}
              max={tab==="Lump"?10000000:100000}
              step={tab==="Lump"?50000:500}
              value={amt}
              onChange={e=>setAmt(+e.target.value)}/>}
        />
        <Row
          label="Time Horizon"
          value={`${years} years`}
          control={<input type="range" min={1} max={40} step={1} value={years} onChange={e=>setYrs(+e.target.value)}/>}
        />
        <Row
          label="Expected Return (p.a.)"
          value={`${(r*100).toFixed(0)}%`}
          control={<input type="range" min={1} max={24} step={0.5} value={r*100} onChange={e=>setRet(+e.target.value)}/>}
        />
        {tab==="Step" && (
          <Row label="Step-up per year" value={`${step}%`}
            control={<input type="range" min={0} max={30} step={1} value={step} onChange={e=>setStep(+e.target.value)}/>}
          />
        )}
        <div className="est">Estimated value: <strong>{inr(est)}</strong></div>
        <MiniChart data={points} maxY={max} />
      </div>
      <p className="calc-note">Illustration only. Past performance is not indicative of future results.</p>
    </section>
  );
}
