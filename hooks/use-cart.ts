"use client";
import { useEffect, useState } from "react";
export type CartItem = { kind: "course"|"gadget"|"machine"|"event"; id: string; title: string; priceAED: number; qty: number; meta?: string };
export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => { const raw = localStorage.getItem("pasa-cart"); if (raw) setItems(JSON.parse(raw)); }, []);
  useEffect(() => { localStorage.setItem("pasa-cart", JSON.stringify(items)); }, [items]);
  const add = (item: CartItem) => setItems(prev => [...prev, item]);
  const remove = (idx: number) => setItems(prev => prev.filter((_, i) => i !== idx));
  const clear = () => setItems([]);
  const total = items.reduce((s, i) => s + i.priceAED * i.qty, 0);
  return { items, add, remove, clear, total };
}
