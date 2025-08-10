"use client";
import { motion, useReducedMotion } from "framer-motion";

export function CoffeeBackground({ enabled }: { enabled: boolean }) {
  const prefersReduced = useReducedMotion();
  if (!enabled || prefersReduced) return null;
  const beans = Array.from({ length: 18 });
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {beans.map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-5xl select-none"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: [ -50, 1200 ], opacity: [0, 0.9, 0.9, 0 ] }}
          transition={{ duration: 12 + (i % 6), repeat: Infinity, delay: i * 0.6, ease: "easeInOut" }}
          style={{ left: `${(i * 7) % 100}%` }}
        >
          ☕
        </motion.div>
      ))}
    </div>
  );
}
