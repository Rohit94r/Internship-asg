"use client";

import { motion } from "framer-motion";
import { Activity, GitBranch, ShieldCheck, Sparkles } from "lucide-react";

import { RepoGraph } from "@/components/architecture/repo-graph";
import { ScoreCard } from "@/components/dashboard/score-card";
import { Badge } from "@/components/ui/badge";
import { demoAnalysis } from "@/lib/constants";

export function HeroDashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.15 }}
      className="glass-panel relative mx-auto mt-14 max-w-6xl overflow-hidden rounded-t-[2rem] p-4 sm:p-5"
    >
      <div className="fine-grid rounded-[1.5rem] border border-border bg-cream/70 p-4 sm:p-6">
        <div className="flex flex-col gap-4 border-b border-border pb-4 md:flex-row md:items-center md:justify-between">
          <div>
            <Badge variant="violet">Live Repository Analysis</Badge>
            <h2 className="mt-3 text-xl font-bold text-navy">lovable-saas-starter</h2>
            <p className="mt-1 text-sm text-muted">214 files / Next.js App Router / Prisma</p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              ["Architecture", "84"],
              ["Security", "78"],
              ["Scalability", "81"],
              ["AI Quality", "88"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-border bg-white/70 px-4 py-3 text-center">
                <p className="text-2xl font-bold text-navy">{value}</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[.88fr_1.12fr]">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <ScoreCard label="Architecture Score" score={84} detail="Service boundaries need consolidation." />
            <ScoreCard label="Security Score" score={78} tone="warning" detail="Auth policy repeats in API routes." />
          </div>
          <div className="rounded-xl border border-border bg-white/50 p-3">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                <GitBranch className="h-4 w-4 text-teal" />
                Repo Graph
              </div>
              <div className="flex gap-2">
                <Activity className="h-4 w-4 text-violet" />
                <ShieldCheck className="h-4 w-4 text-success" />
                <Sparkles className="h-4 w-4 text-teal" />
              </div>
            </div>
            <RepoGraph analysis={demoAnalysis} compact />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
