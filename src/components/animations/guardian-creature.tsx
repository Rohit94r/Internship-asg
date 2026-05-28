"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

export function GuardianCreature({ className }: { className?: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const eyeRef = useRef<HTMLDivElement>(null);
  const tailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(wrapperRef.current, {
        y: -18,
        x: 8,
        rotation: 1.6,
        duration: 5.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(eyeRef.current, {
        opacity: 0.35,
        scale: 1.2,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(tailRef.current, {
        rotate: 8,
        transformOrigin: "10% 50%",
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={cn(
        "pointer-events-none relative mx-auto aspect-square w-[270px] select-none sm:w-[340px] lg:w-[410px]",
        className,
      )}
    >
      <div className="absolute inset-10 animate-pulseGlow rounded-full bg-teal/20 blur-3xl" />
      <Image
        src="/images/ai-guardian.png"
        alt="AI architecture guardian"
        fill
        priority
        sizes="(max-width: 768px) 270px, 410px"
        className="object-contain mix-blend-multiply drop-shadow-[0_28px_50px_rgba(19,47,92,0.14)]"
      />
      <div
        ref={eyeRef}
        className="absolute left-[58%] top-[37%] h-5 w-10 rounded-full bg-teal/30 blur-md"
      />
      <div
        ref={tailRef}
        className="absolute bottom-[18%] left-[10%] h-2 w-24 rounded-full bg-gradient-to-r from-transparent via-violet/30 to-transparent blur-sm"
      />
      <div className="absolute inset-x-10 bottom-8 h-10 rounded-full bg-navy/10 blur-2xl" />
    </div>
  );
}
