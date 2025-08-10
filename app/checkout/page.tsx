"use client";
import { useState } from "react";

export default function Checkout(){
  const [status, setStatus] = useState<string | null>(null);
  const [form, setForm] = useState({ name:"", phone:"", email:"", address:"", notes:"" });
  async function placeOrder() {
    const items = [{ kind:"gadget", id:"demo", title:"Demo Item", priceAED: 100, qty:1 }];
    const subtotalAED = 100;
    const res = await fetch("/api/checkout", { method: "POST", body: JSON.stringify({ items, subtotalAED, customer: form }) });
    const data = await res.json();
    setStatus(res.ok ? `Order placed! Ref: ${data.orderNo}` : data.error || "Failed");
  }
  return (
    <main className="mx-auto max-w-3xl p-4 space-y-4">
      <h1 className="text-3xl font-bold">Checkout</h1>
      {(["name","phone","email","address","notes"] as const).map(k => (
        <input key={k} className="w-full rounded-2xl p-2 bg-roast-800" placeholder={k} value={(form as any)[k]} onChange={e=>setForm({...form, [k]: e.target.value})} />
      ))}
      <button className="btn" onClick={placeOrder}>Place Order</button>
      {status && <p className="pt-2 text-sm opacity-80">{status}</p>}
    </main>
  );
}
