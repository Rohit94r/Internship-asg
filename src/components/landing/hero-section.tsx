"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

import { AnimatedGrid } from "@/components/animations/animated-grid";
import { ArchitectureLines } from "@/components/animations/architecture-lines";
import { FloatingParticles } from "@/components/animations/floating-particles";
import { GuardianCreature } from "@/components/animations/guardian-creature";
import { Button } from "@/components/ui/button";

import { HeroDashboardMockup } from "./hero-dashboard-mockup";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <AnimatedGrid />
      <ArchitectureLines className="opacity-80" />
      <FloatingParticles />

      <div className="container relative z-10 pt-24 sm:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_380px]">
          <div className="mx-auto max-w-4xl text-center lg:mx-0 lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-bold uppercase tracking-[0.42em] text-navy"
            >
              AI architecture intelligence for modern codebases
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="mt-6 font-serif text-[clamp(3.6rem,8vw,8.4rem)] leading-[0.94] text-navy text-balance"
            >
              Your AI Code Architect.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-muted lg:mx-0"
            >
              AI agents that understand, review, and improve codebases with full architectural context.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <Button asChild size="lg">
                <Link href="/dashboard">
                  Start now
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href="#live-dashboard">
                  <Play className="h-5 w-5" />
                  View Demo
                </a>
              </Button>
            </motion.div>
          </div>

          <div className="relative hidden lg:block">
            <GuardianCreature />
          </div>
        </div>

        <HeroDashboardMockup />
      </div>
    </section>
  );
}
