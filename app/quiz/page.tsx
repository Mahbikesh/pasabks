"use client";
import { useEffect, useState } from "react";
export default function Quiz(){
  const [qs, setQs] = useState<any[]>([]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [code, setCode] = useState<string|undefined>();
  useEffect(()=>{ (async()=>{ const r = await fetch("/api/quiz"); const d = await r.json(); setQs(d.qs); })(); },[]);
  async function answer(idx:number){
    if(qs[i].correctIdx === idx) setScore(s=>s+1);
    if(i+1 === qs.length){ setDone(true); const percent = (score+1===10)?10:(score+1>=5?5:0); if(percent){ const r = await fetch("/api/discounts", { method:"POST", body: JSON.stringify({ percent }) }); const d = await r.json(); setCode(d.code); } } else setI(i+1);
  }
  if(!qs.length) return <main className="p-6">Loading…</main>;
  if(done) return <main className="mx-auto max-w-xl p-6 card space-y-3"><h1 className="text-2xl font-bold">Your Score: {score}/10</h1>{code ? <p>Discount code: <b>{code}</b> (expires in 7 days)</p>:<p>No code this time. Try again!</p>}</main>;
  const q = qs[i];
  return (<main className="mx-auto max-w-xl p-6 card space-y-3"><div className="text-sm opacity-70">Question {i+1}/10</div><h1 className="text-xl font-semibold">{q.question}</h1><div className="grid gap-2">{q.options.map((op:string, idx:number)=>(<button key={idx} className="btn" onClick={()=>answer(idx)}>{op}</button>))}</div></main>);
}
