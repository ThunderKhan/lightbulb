import Link from "next/link";

export function Bulb({ state = "idle" }: { state?: "idle" | "listening" | "thinking" | "speaking" | "aha" }) {
  return <svg className={"bulb " + state} viewBox="0 0 160 184" role="img" aria-label={"Lightbulb: " + state}>
    <defs><radialGradient id="warm-light"><stop stopColor="#fff4d9"/><stop offset=".45" stopColor="#ffb077"/><stop offset="1" stopColor="#f76926"/></radialGradient></defs>
    <circle className="halo" cx="80" cy="70" r="67" fill="#f76926" opacity=".14"/>
    <circle className="lamp" cx="80" cy="70" r="48" fill="url(#warm-light)"/>
    <path d="M59 113H101L97 151Q80 163 63 151Z" fill="#a9cee7"/>
    <path d="M63 125L98 120M64 135L97 130M66 145L95 140" stroke="#01598c" strokeWidth="4" strokeLinecap="round"/>
    <rect x="70" y="156" width="20" height="8" rx="3" fill="#a9cee7"/>
  </svg>;
}
export function Brand() {
  return <Link className="wordmark" href="/"><svg viewBox="0 0 24 30" width="23" height="29" aria-hidden="true"><circle cx="12" cy="10" r="8" fill="#f76926"/><path d="M8 17H16V24H8Z" fill="currentColor"/><path d="M9 19L15 18M9 22L15 21" stroke="#f2faff" strokeWidth="1.2"/><path d="M10 26H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>lightbulb</Link>;
}
