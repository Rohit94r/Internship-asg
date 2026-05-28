"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { cn, formatPercent } from "@/lib/utils";

export function ScoreCard({
  label,
  score,
  detail,
  tone = "teal",
}: {
  label: string;
  score: number;
  detail: string;
  tone?: "teal" | "violet" | "navy" | "warning";
}) {
  const color =
    tone === "violet"
      ? "text-violet"
      : tone === "warning"
        ? "text-warning"
        : tone === "navy"
          ? "text-navy"
          : "text-teal";

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-xl border border-border bg-cream/80 p-4 shadow-sm backdrop-blur"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted">
            {label}
          </p>
          <div className={cn("mt-2 text-3xl font-bold", color)}>
            {formatPercent(score)}
          </div>
        </div>
        <span className="rounded-full border border-border bg-white/70 p-2 text-navy">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <Progress value={score} className="mt-4" />
      <p className="mt-3 text-sm leading-6 text-muted">{detail}</p>
    </motion.div>
  );
}
