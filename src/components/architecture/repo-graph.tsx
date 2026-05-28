"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import type { AnalysisResult, GraphNode } from "@/types/analysis";

const nodeTone: Record<GraphNode["type"], string> = {
  route: "bg-teal text-white",
  component: "bg-violet text-white",
  service: "bg-navy text-cream",
  database: "bg-success text-white",
  auth: "bg-warning text-white",
  ai: "bg-ink text-cream",
};

export function RepoGraph({
  analysis,
  compact = false,
}: {
  analysis: AnalysisResult;
  compact?: boolean;
}) {
  const { nodes, edges } = analysis.graph;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-cream/70 fine-grid shadow-sm",
        compact ? "h-[280px]" : "h-[420px]",
      )}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
        {edges.map((edge) => {
          const from = nodes.find((node) => node.id === edge.from);
          const to = nodes.find((node) => node.id === edge.to);
          if (!from || !to) return null;

          return (
            <motion.line
              key={`${edge.from}-${edge.to}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={edge.strength > 0.8 ? "#0F8B8D" : "#7B61FF"}
              strokeOpacity={0.38 + edge.strength * 0.28}
              strokeWidth={0.35 + edge.strength * 0.35}
              strokeDasharray="2 2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4 }}
            />
          );
        })}
      </svg>

      {nodes.map((node, index) => (
        <motion.div
          key={node.id}
          className="absolute"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08 }}
        >
          <div
            className={cn(
              "flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full px-3 py-2 text-xs font-bold shadow-soft ring-4 ring-cream/80",
              nodeTone[node.type],
            )}
          >
            <span className="h-2 w-2 rounded-full bg-current opacity-70" />
            {node.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
