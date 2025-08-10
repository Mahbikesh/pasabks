"use client";
import { useCart } from "@/hooks/use-cart";

export function CartDrawer() {
  const { items, remove, total } = useCart();
  return (
    <div className="relative">
      <a href="/checkout" className="btn">Cart ({items.length})</a>
      <div className="sr-only">Subtotal AED {total}</div>
    </div>
  );
}
