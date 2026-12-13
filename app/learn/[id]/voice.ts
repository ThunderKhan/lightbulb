"use client";
import { useEffect, useRef, useState } from "react";

type Recognition = {
  lang: string; interimResults: boolean; continuous: boolean;
  onresult: ((event:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void)|null;
  onerror: (()=>void)|null; onend: (()=>void)|null;
  start():void; stop():void; abort():void;
};
type VoiceWindow = Window & { SpeechRecognition?:new()=>Recognition; webkitSpeechRecognition?:new()=>Recognition };
export function useVoice(onText:(text:string)=>void,onError:(message:string)=>void) {
  const [listening,setListening]=useState(false),[speaking,setSpeaking]=useState(false);
  const recognition=useRef<Recognition|null>(null);
  const utterance=useRef<SpeechSynthesisUtterance|null>(null);
  function stopSpeech(){utterance.current=null;if("speechSynthesis" in window)window.speechSynthesis.cancel();setSpeaking(false);}
  function stopMic(){recognition.current?.stop();}
  function cancelMic(){const mic=recognition.current;recognition.current=null;mic?.abort();setListening(false);}
  function toggleMic(){
    if(listening){stopMic();return;}
    stopSpeech();
    const w=window as VoiceWindow, Constructor=w.SpeechRecognition??w.webkitSpeechRecognition;
    if(!Constructor){onError("Speech recognition is unavailable here. Please type instead.");return;}
    try{
      const mic=new Constructor();recognition.current=mic;mic.lang="en-IN";mic.interimResults=false;mic.continuous=false;
      mic.onresult=e=>{if(recognition.current===mic)onText(e.results[0]?.[0]?.transcript??"");};
      mic.onerror=()=>{if(recognition.current===mic){setListening(false);onError("Microphone unavailable. Try again or type.");}};
      mic.onend=()=>{if(recognition.current===mic){recognition.current=null;setListening(false);}};
      mic.start();setListening(true);
    }catch{setListening(false);onError("Microphone unavailable. Try typing.");}
  }
  function speak(text:string){
    stopSpeech();
    if(!("speechSynthesis" in window)||!text.trim()){onError("Speech playback unavailable.");return;}
    const u=new SpeechSynthesisUtterance(text);utterance.current=u;u.lang="en-IN";
    u.onstart=()=>{if(utterance.current===u)setSpeaking(true);};
    u.onend=()=>{if(utterance.current===u){utterance.current=null;setSpeaking(false);}};
    u.onerror=()=>{if(utterance.current===u){utterance.current=null;setSpeaking(false);onError("Speech playback unavailable.");}};
    window.speechSynthesis.speak(u);
  }
  useEffect(()=>()=>{recognition.current?.abort();recognition.current=null;utterance.current=null;if("speechSynthesis" in window)window.speechSynthesis.cancel();},[]);
  return {listening,speaking,toggleMic,cancelMic,speak,stopSpeech};
}
