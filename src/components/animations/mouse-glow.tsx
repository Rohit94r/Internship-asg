"use client";

import { useEffect, useRef } from "react";

export function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const onMove = (event: MouseEvent) => {
      node.style.setProperty("--x", `${event.clientX}px`);
      node.style.setProperty("--y", `${event.clientY}px`);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed inset-0 z-50 opacity-70"
      style={{
        background:
          "radial-gradient(440px circle at var(--x, 50%) var(--y, 10%), rgba(15, 139, 141, 0.11), transparent 45%)",
      }}
    />
  );
}
