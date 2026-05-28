"use client";

import { motion } from "framer-motion";

import { IssueCard } from "@/components/dashboard/issue-card";
import { showcaseIssues } from "@/lib/constants";

import { SectionHeading } from "./section-heading";

export function BugShowcase() {
  return (
    <section className="section-shell border-y border-border bg-cream/40">
      <div className="container">
        <SectionHeading
          eyebrow="Bug detection showcase"
          title="Find the invisible architecture problems hiding inside generated repos."
          description="Every report links symptoms to affected paths, severity, and a concrete refactor recommendation."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {showcaseIssues.map((issue, index) => (
            <motion.div
              key={issue.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <IssueCard issue={issue} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
