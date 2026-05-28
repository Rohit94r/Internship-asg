"use client";

import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

import { problemCards } from "@/lib/constants";

import { SectionHeading } from "./section-heading";

export function ProblemSection() {
  return (
    <section className="section-shell">
      <div className="container">
        <SectionHeading
          eyebrow="The validation gap"
          title="AI helps developers ship fast. But nobody validates what ships."
          description="ExplainMyCode AI turns generated codebases into inspectable systems before technical debt becomes product risk."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {problemCards.map((card, index) => (
            <motion.div
              key={card}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-border bg-cream/70 p-5 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-teal/25"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-warning/10 text-warning">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-navy">{card}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                Detected as structured repository evidence, scored by severity, and connected to a practical fix path.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
