"use client";

import { motion } from "framer-motion";
import { BrainCircuit, GitPullRequestArrow, Upload } from "lucide-react";

import { RepoGraph } from "@/components/architecture/repo-graph";
import { demoAnalysis } from "@/lib/constants";

import { SectionHeading } from "./section-heading";

const steps = [
  {
    icon: Upload,
    title: "Import Repo",
    copy: "Connect GitHub or upload a ZIP archive. Invalid, empty, and malformed repositories return readable fallback states.",
    bullets: ["GitHub upload", "ZIP upload"],
  },
  {
    icon: GitPullRequestArrow,
    title: "Analyze Architecture",
    copy: "The analyzer indexes graph structure, routes, database shape, dependencies, and generated-code repetition.",
    bullets: ["Graph indexing", "Dependency mapping", "Route scanning", "DB analysis"],
  },
  {
    icon: BrainCircuit,
    title: "Generate Intelligence",
    copy: "Scores, technical debt reports, security findings, README drafts, and repo-aware chat become one product surface.",
    bullets: ["Production score", "Security reports", "Architecture fixes"],
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-shell">
      <div className="container">
        <SectionHeading
          eyebrow="How it works"
          title="A repository intelligence pipeline for the AI-built software era."
          description="From import to graph analysis to AI-generated remediation plans, ExplainMyCode AI keeps every stage visible."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <div className="grid gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.article
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-xl border border-border bg-cream/70 p-5 shadow-sm"
                >
                  <div className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-cream">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.24em] text-teal">
                        Step {index + 1}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold text-navy">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted">{step.copy}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {step.bullets.map((bullet) => (
                          <span
                            key={bullet}
                            className="rounded-full border border-border bg-white/60 px-3 py-1 text-xs font-semibold text-navy/75"
                          >
                            {bullet}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
          <div className="relative">
            <div className="absolute inset-4 border border-teal/10" />
            <RepoGraph analysis={demoAnalysis} />
          </div>
        </div>
      </div>
    </section>
  );
}
