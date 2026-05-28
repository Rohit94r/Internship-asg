"use client";

import { motion } from "framer-motion";

const particles = [
  { label: "API", x: "10%", y: "18%", delay: 0 },
  { label: "DB", x: "83%", y: "26%", delay: 0.8 },
  { label: "AUTH", x: "68%", y: "14%", delay: 1.4 },
  { label: "SEO", x: "18%", y: "68%", delay: 0.4 },
  { label: "AI", x: "76%", y: "72%", delay: 1.1 },
];

export function FloatingParticles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {particles.map((particle) => (
        <motion.div
          key={particle.label}
          className="absolute rounded-full border border-border bg-cream/80 px-3 py-1 text-[10px] font-bold tracking-[0.28em] text-navy/70 shadow-sm backdrop-blur"
          style={{ left: particle.x, top: particle.y }}
          animate={{ y: [0, -12, 0], opacity: [0.45, 0.9, 0.45] }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        >
          {particle.label}
        </motion.div>
      ))}
    </div>
  );
}
