"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Brand } from "../brand";
import { topics, type Topic } from "@/lesson";

export default function Start() {
  const router=useRouter();
  const [topic,setTopic]=useState<Topic>("free-fall"),[consent,setConsent]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState("");
  async function start() {
    setBusy(true);setError("");
    try {
      const response=await fetch("/api/session",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({topic,consent})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||"Could not start.");
      router.push("/learn/"+data.id);
    } catch(e) {setError(e instanceof Error?e.message:"Could not start.");setBusy(false);}
  }
  return <><header className="site-header"><Brand/></header><main className="start">
    <p className="eyebrow">Your learning studio</p><h1>Pick a question.</h1><p>Start with an idea you can test yourself.</p>
    <fieldset disabled={busy}><legend>Choose a topic</legend>{(Object.keys(topics) as Topic[]).map(id=><label className={"topic "+(topic===id?"selected":"")} key={id}><input type="radio" name="topic" checked={topic===id} onChange={()=>setTopic(id)}/><span><strong>{topics[id].title}</strong><small>{topics[id].concept}</small></span></label>)}</fieldset>
    <label className="consent"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> I am an adult and agree to store my lesson answers and reasoning locally for up to seven days of access. I can delete the lesson. No recording is stored.</label>
    <button className="button accent" disabled={!consent||busy} onClick={start}>{busy?"Opening studio…":"Open studio"}</button>
    {error&&<p role="alert" className="error">{error}</p>}
  </main></>;
}
