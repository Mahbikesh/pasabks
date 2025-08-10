"use client";
import { useEffect, useState } from "react";
import { CoffeeBackground } from "./background";

export function CoffeeBackgroundToggle() {
  const [enabled, setEnabled] = useState(true);
  useEffect(() => { const v = localStorage.getItem("coffee-bg"); if (v) setEnabled(v === "1"); }, []);
  useEffect(() => { localStorage.setItem("coffee-bg", enabled ? "1" : "0"); }, [enabled]);
  return (
    <>
      <div className="fixed right-4 top-4 z-20 flex items-center gap-2 rounded-2xl bg-black/40 px-3 py-2">
        <span className="text-sm opacity-80">Motion</span>
        <input type="checkbox" checked={enabled} onChange={e=>setEnabled(e.target.checked)} />
      </div>
      <CoffeeBackground enabled={enabled} />
    </>
  );
}
