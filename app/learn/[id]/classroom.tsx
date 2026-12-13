"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Brand, Bulb } from "../../brand";
import { evidence, topics, validParameters, type Action, type Lesson, type Parameters } from "@/lesson";
import { parametersSchema } from "@/contracts";
import { readEvents } from "@/stream";
import { Canvas } from "./canvas";
import { useVoice } from "./voice";

type Session = {id:string;version:number;state:Lesson};
const eventSchema=z.discriminatedUnion("type",[
  z.object({type:z.literal("text"),text:z.string()}),
  z.object({type:z.literal("proposal"),parameters:parametersSchema,version:z.number().int()}),
  z.object({type:z.literal("done")}),
  z.object({type:z.literal("error"),message:z.string()}),
]);
const phases=["reason","predict","experiment","explain","transfer","review"];
async function api(id:string,method="GET",payload?:unknown):Promise<Session>{
  const r=await fetch("/api/session/"+encodeURIComponent(id),{method,headers:{"Content-Type":"application/json"},body:payload===undefined?undefined:JSON.stringify(payload),cache:"no-store"});
  const data=await r.json();
  if(!r.ok)throw new Error(data.error||"Lesson unavailable.");
  return data;
}
export default function Classroom({id}:{id:string}){
  const router=useRouter();
  const [session,setSession]=useState<Session|null>(null),[loading,setLoading]=useState(true),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  const [draft,setDraft]=useState<Parameters|null>(null),[answer,setAnswer]=useState(""),[question,setQuestion]=useState(""),[reply,setReply]=useState(""),[consent,setConsent]=useState(false),[thinking,setThinking]=useState(false);
  const [proposal,setProposal]=useState<{parameters:Parameters;version:number}|null>(null);
  const request=useRef<AbortController|null>(null),mutation=useRef(false);
  const voice=useVoice(setQuestion,setError);
  useEffect(()=>{
    let alive=true;
    api(id).then(s=>{if(alive){setSession(s);setDraft(s.state.parameters);}}).catch(e=>{if(alive)setError(e.message);}).finally(()=>{if(alive)setLoading(false);});
    return()=>{alive=false;request.current?.abort();request.current=null;};
  },[id]);
  function cancel(){
    request.current?.abort();request.current=null;setThinking(false);voice.stopSpeech();voice.cancelMic();setProposal(null);
  }
  async function act(action:Action){
    if(!session||mutation.current||thinking)return;
    mutation.current=true;setBusy(true);setError("");setProposal(null);
    try{const s=await api(id,"PATCH",{version:session.version,action});setSession(s);setDraft(s.state.parameters);setAnswer("");}
    catch(e){setError(e instanceof Error?e.message:"Action failed.");}
    finally{mutation.current=false;setBusy(false);}
  }
  async function ask(){
    if(!session||request.current||mutation.current||!question.trim()||!consent)return;
    voice.stopSpeech();voice.cancelMic();setError("");setReply("");setProposal(null);
    const controller=new AbortController();request.current=controller;setThinking(true);
    let complete=false;
    try{
      const r=await fetch("/api/tutor/respond",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,version:session.version,text:question,consent}),signal:controller.signal});
      if(!r.ok){const data=await r.json();throw new Error(data.error||"Tutor unavailable.");}
      if(!r.body)throw new Error("No response stream.");
      await readEvents(r.body,raw=>{
        if(request.current!==controller)return;
        const event=eventSchema.parse(raw);
        if(event.type==="text")setReply(old=>old+event.text);
        if(event.type==="proposal")setProposal({parameters:event.parameters,version:event.version});
        if(event.type==="error")throw new Error(event.message);
        if(event.type==="done")complete=true;
      });
      if(!complete&&!controller.signal.aborted)throw new Error("Response incomplete.");
    }catch(e){if(!controller.signal.aborted&&request.current===controller)setError(e instanceof Error?e.message:"Tutor unavailable.");}
    finally{if(request.current===controller){request.current=null;setThinking(false);}}
  }
  async function remove(){
    if(mutation.current||!window.confirm("Delete this lesson and its saved answers?"))return;
    cancel();mutation.current=true;setBusy(true);
    try{await api(id,"DELETE");router.push("/learn");}
    catch(e){setError(e instanceof Error?e.message:"Deletion failed.");mutation.current=false;setBusy(false);}
  }
  if(!session)return <><header className="site-header"><Brand/></header><main className="start"><h1>{loading?"Opening studio…":"Lesson unavailable"}</h1><p role="status">{error}</p><Link href="/learn">Start another lesson</Link></main></>;
  const s=session.state,t=topics[s.topic],p=draft??s.parameters,locked=busy||thinking,dirty=JSON.stringify(p)!==JSON.stringify(s.parameters);
  const proof=evidence(s);
  const orb=voice.listening?"listening":voice.speaking?"speaking":thinking?"thinking":s.phase==="review"&&proof.demonstrated?"aha":"idle";
  return <><header className="site-header"><Brand/><span className="session-label">Learning studio</span><Link href="/learn" onClick={cancel}>New lesson</Link></header>
    <main className="classroom">
      <div className="lesson-title"><div><p className="eyebrow">Your experiment</p><h1>{t.title}</h1></div><span className="muted">Step {phases.indexOf(s.phase)+1} of 6</span></div>
      <nav aria-label="Lesson progress" className="phase-track">{phases.map((phase,i)=><span key={phase} aria-current={phase===s.phase?"step":undefined} className={i<=phases.indexOf(s.phase)?"reached":""}>{i+1} {phase}</span>)}</nav>
      {error&&<div className="error" role="alert">{error} <button className="text-button" onClick={()=>window.location.reload()}>Reload lesson</button></div>}
      <div className="studio-grid">
        <section className="learning-panel">
          {s.phase==="reason"&&<><h2>What is your reasoning?</h2><p>There is no pressure to be right. Tell us what you expect and why.</p><label>My initial idea<textarea maxLength={1000} value={answer} onChange={e=>setAnswer(e.target.value)}/></label><button className="button" disabled={locked||!answer.trim()} onClick={()=>act({type:"reason",text:answer})}>Make a prediction</button></>}
          {(s.phase==="predict"||s.phase==="transfer")&&<><h2>{s.phase==="predict"?t.prediction:t.transfer}</h2><div className="choice-list">{(s.phase==="predict"?t.choices:t.transferChoices).map((choice,i)=><button className="choice" disabled={locked} key={choice} onClick={()=>act({type:s.phase==="predict"?"predict":"transfer",answer:i})}>{choice}<span aria-hidden="true">→</span></button>)}</div></>}
          {s.phase==="experiment"&&<><p className="observation">{s.prediction===t.correct?"Your prediction matches the ideal model. Test whether it holds as you change variables.":"Your prediction suggests a possible misconception. Test it before deciding what needs to change."}</p><Canvas topic={s.topic} parameters={p} disabled={locked} onChange={setDraft}/><div className="actions"><button className="button" disabled={locked||!dirty||!validParameters(p)} onClick={()=>act({type:"set",parameters:p})}>Save variables</button><button className="button secondary" disabled={locked} onClick={()=>act({type:"reset"})}>Reset</button><button className="button accent" disabled={locked||dirty} onClick={()=>act({type:"observe"})}>I observed the result</button></div>{dirty&&<small>Save your variable changes before continuing.</small>}</>}
          {s.phase==="explain"&&<><h2>Explain what happened.</h2><p>{t.explanation}</p><label>In your own words<textarea maxLength={1000} value={answer} onChange={e=>setAnswer(e.target.value)}/></label><button className="button" disabled={locked||!answer.trim()} onClick={()=>act({type:"explain",text:answer})}>Check understanding</button></>}
          {s.phase==="review"&&<><p className="eyebrow">Knowledge DNA · Session evidence</p><h2>{proof.demonstrated?"You demonstrated this concept on the transfer question.":s.transfer===null?"Understanding check not completed.":"This concept needs another look."}</h2><dl className="recap"><dt>Concept</dt><dd>{proof.concept}</dd><dt>Initial prediction</dt><dd>{proof.predicted}{s.prediction!==null?" ("+(proof.predictionCorrect?"correct":"not correct")+")":""}</dd><dt>Transfer answer</dt><dd>{proof.transferred}</dd><dt>Attempts</dt><dd>{proof.attempts}</dd><dt>Next practice</dt><dd>{proof.next}</dd></dl><p>{t.explanation}</p><p className="muted">One question is evidence, not a mastery score. This recap is saved to your guest lesson.</p><div className="actions">{s.transfer!==null&&!proof.demonstrated&&proof.attempts<5&&<button className="button" disabled={locked} onClick={()=>act({type:"retry"})}>Try the experiment again</button>}<Link className="button secondary" href="/learn" onClick={cancel}>Another lesson</Link></div></>}
          <div className="session-actions">{s.phase!=="review"&&<button className="text-button" disabled={locked} onClick={()=>act({type:"end"})}>End and review</button>}<button className="text-button" disabled={busy} onClick={remove}>Delete saved lesson</button></div>
        </section>
        <aside className="guide"><div className="orb-stage"><Bulb state={orb}/><p role="status">{orb==="idle"?"Ready":orb==="listening"?"Listening":orb==="thinking"?"Thinking":orb==="aha"?"Transfer check complete":"Speaking"}</p></div>
          <h2>Talk it through.</h2><p className="muted">Optional live AI. The guided experiment works independently.</p>
          <label className="consent"><input type="checkbox" checked={consent} onChange={e=>{setConsent(e.target.checked);if(!e.target.checked)cancel();}}/>Allow sending my question and lesson context to the configured Google AI provider. Browser speech recognition may use a browser service.</label>
          <label>Your question<textarea value={question} maxLength={1000} onChange={e=>setQuestion(e.target.value)} placeholder="Why did that happen?"/></label>
          <div className="actions"><button className="button" disabled={!consent||locked||voice.listening||!question.trim()} onClick={ask}>Ask tutor</button><button className="button secondary" disabled={!consent||busy||thinking} onClick={voice.toggleMic}>{voice.listening?"Stop mic":"Speak question"}</button>{(thinking||voice.speaking||voice.listening)&&<button className="text-button" onClick={cancel}>Stop</button>}</div>
          {reply&&<div className="reply"><h3>Tutor response</h3><p aria-live="polite">{reply}</p><button className="text-button" disabled={thinking||voice.listening} onClick={()=>voice.speak(reply)}>Read aloud</button></div>}
          {proposal&&<div className="reply"><p>Suggested variable change (not applied): {Object.entries(proposal.parameters).map(([k,v])=>k+" "+v).join(", ")}</p><button className="button secondary" disabled={locked||s.phase!=="experiment"||proposal.version!==session.version} onClick={()=>act({type:"set",parameters:proposal.parameters})}>Apply suggestion</button></div>}
          <small>Voice uses browser capabilities; animation reflects speech events, not fabricated audio amplitude.</small>
        </aside>
      </div>
    </main></>;
}
