"use client";
import { useState } from "react";
import { descent, freeFall, validParameters, parameterSpecs, type Parameters, type Topic } from "@/lesson";

const format=(n:number)=>Math.abs(n)>=10000?n.toExponential(3):Number(n.toFixed(3)).toString();

export function Canvas({topic,parameters,onChange,disabled}:{topic:Topic;parameters:Parameters;onChange:(p:Parameters)=>void;disabled:boolean}) {
  const [time,setTime]=useState(0);
  const valid=validParameters(parameters);
  const p=parameters;
  const keys:(keyof Parameters)[]=topic==="free-fall"?["massA","massB","height"]:["rate","x","steps"];
  const f=valid&&topic==="free-fall"?freeFall(p.height):null;
  const points=valid&&topic==="gradient-descent"?descent(p.rate,p.x,p.steps):[];
  const extent=Math.max(1,...points.map(point=>Math.abs(point.x)));
  const y=(x:number)=>125-x/extent*87;
  const xx=(k:number)=>44+k/Math.max(1,p.steps)*292;
  const fallingY=48+(p.height===0?1:time*time)*130;
  return <section className="canvas" aria-label="Living Canvas">
    <div className="canvas-head"><span className="eyebrow">Living Canvas</span><span className="muted">Deterministic model</span></div>
    {valid?topic==="free-fall"&&f?<><svg viewBox="0 0 380 230" role="img" aria-label="Two masses fall together with equal acceleration under ideal vacuum conditions">
      <path d="M35 190H345M35 48V190" stroke="#66879b" fill="none"/><path d="M90 48V190M250 48V190" stroke="#a9cee7" strokeDasharray="5 5"/>
      <circle cx="125" cy={fallingY} r={9+Math.sqrt(p.massA)*.7} fill="#01598c"/><circle cx="255" cy={fallingY} r={9+Math.sqrt(p.massB)*.7} fill="#f76926"/>
      <text x="125" y="25" textAnchor="middle">{format(p.massA)} kg</text><text x="255" y="25" textAnchor="middle">{format(p.massB)} kg</text>
      <text x="190" y="216" textAnchor="middle">Ground · {format(f.time)} s arrival</text>
    </svg><label className="time-control">Time through fall <input aria-label="Time through fall" type="range" min="0" max="1" step=".01" value={time} onChange={e=>setTime(e.target.valueAsNumber)}/><output>{format(f.time*time)} s</output></label>
    <p className="result">Both arrive in <strong>{format(f.time)} s</strong> at {format(f.velocity)} m/s. Same height, release from rest, vacuum, g = 9.81 m/s².</p></>:<>
    <svg viewBox="0 0 380 250" role="img" aria-label="Gradient descent x value by iteration with zero reference line">
      <path d="M44 29V221H345M44 125H345" stroke="#66879b" fill="none"/><text x="13" y="26">x</text><text x="342" y="241">k</text><text x="12" y="129">0</text>
      <text x="8" y="42">{format(extent)}</text><text x="3" y="215">−{format(extent)}</text>
      <polyline points={points.map(v=>xx(v.k)+","+y(v.x)).join(" ")} fill="none" stroke="#01598c" strokeWidth="2"/>
      {points.map(v=><circle key={v.k} cx={xx(v.k)} cy={y(v.x)} r="3.8" fill="#f76926"/>)}
    </svg><p className="result">x after {p.steps} steps: <strong>{format(points.at(-1)?.x??0)}</strong> · final loss {format(points.at(-1)?.loss??0)}. Formula: x ← (1−2η)x.</p></>:<p className="error" role="status">Enter values in the indicated ranges.</p>}
    <fieldset disabled={disabled} className="parameters"><legend>Change the variables</legend>{keys.map(key=>{const [label,min,max,step]=parameterSpecs[key];return <label key={key}>{label}<input type="number" min={min} max={max} step={step} value={Number.isFinite(p[key])?p[key]:""} onChange={e=>onChange({...p,[key]:e.target.valueAsNumber})}/><input aria-label={label+" slider"} type="range" min={min} max={max} step={step} value={Number.isFinite(p[key])?Math.min(max,Math.max(min,p[key])):min} onChange={e=>onChange({...p,[key]:e.target.valueAsNumber})}/><small>{min} to {max}</small></label>;})}</fieldset>
  </section>;
}
