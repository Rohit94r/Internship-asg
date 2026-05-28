"use client";

import { motion } from "framer-motion";
import { Boxes, Check } from "lucide-react";

import { featureCards } from "@/lib/constants";

import { SectionHeading } from "./section-heading";

export function FeaturesGrid() {
  return (
    <section id="features" className="section-shell border-y border-border bg-cream/40">
      <div className="container">
        <SectionHeading
          eyebrow="Feature grid"
          title="Everything a production reviewer wants before merge."
          description="Architecture intelligence, code quality signals, and launch-readiness reports in one AI-native workflow."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featureCards.map((feature, index) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.025 }}
              className="rounded-xl border border-border bg-cream/75 p-5 shadow-sm transition hover:-translate-y-1 hover:bg-white/70"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-teal/10 text-teal">
                  <Boxes className="h-5 w-5" />
                </span>
                <Check className="h-4 w-4 text-success" />
              </div>
              <h3 className="mt-5 text-base font-semibold text-navy">{feature}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                Scored, explained, and connected to repository paths for faster remediation.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
