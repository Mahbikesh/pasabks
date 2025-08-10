"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
export default function Login(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <main className="mx-auto max-w-sm p-6 card space-y-3">
      <h1 className="text-2xl font-bold">Admin Login</h1>
      <input className="w-full rounded-2xl p-2 bg-roast-800" placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" className="w-full rounded-2xl p-2 bg-roast-800" placeholder="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn" onClick={()=>signIn("credentials", { email, password, callbackUrl: "/admin" })}>Login</button>
    </main>
  );
}
