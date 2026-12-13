import Link from "next/link";
import { Brand, Bulb } from "./brand";

export default function Home() {
  return <>
    <header className="site-header"><Brand/><Link className="button" href="/learn">Start learning</Link></header>
    <main className="landing">
      <section className="hero">
        <div className="hero-copy"><p className="eyebrow">A different way to understand</p><h1>Make it<br/>click<span>.</span></h1>
          <p className="lede">Talk it through. See it happen. Understand why.</p>
          <p>Lightbulb turns your own predictions into interactive STEM experiments, then helps you test what you actually learned.</p>
          <Link className="button accent" href="/learn">Start learning <span aria-hidden="true">↗</span></Link>
          <small>Two guided lessons · No account required</small>
        </div>
        <div className="hero-stage"><div className="stage-top"><span>THE LIGHT STUDIO</span><span>01 / LEARN</span></div><Bulb/><h2>What would you<br/>like to understand?</h2><p>Ask. Predict. Experiment.</p></div>
      </section>
      <section className="principles" aria-labelledby="how"><h2 id="how">Understanding is a process.</h2>
        <div className="steps">{[["01","Predict","Explain what you think will happen."],["02","Experiment","Change real variables and see the result."],["03","Transfer","Try a new question and see what clicked."]].map(([n,title,copy])=><article key={n}><span className="eyebrow">{n}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>
      <section className="topics-strip"><h2>Start with a real question.</h2><Link href="/learn">Explore free fall and gradient descent ↗</Link></section>
    </main>
    <footer className="site-footer"><Brand/><span>Independent development preview · Not a grading service</span></footer>
  </>;
}
