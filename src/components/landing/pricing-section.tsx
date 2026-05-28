"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";

import { Button } from "@/components/ui/button";

import { SectionHeading } from "./section-heading";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "For individual developers exploring AI-generated codebases.",
    features: [
      "5 repository analyses / month",
      "Architecture score",
      "Issue detection",
      "Repo chat (10 messages)",
      "ZIP & GitHub upload",
    ],
    cta: "Start free",
    href: "/dashboard",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "per month",
    description: "For teams shipping AI-native software at scale.",
    features: [
      "Unlimited analyses",
      "Full architecture graph",
      "Security & debt reports",
      "Unlimited repo chat",
      "CSV import",
      "README generator",
      "Priority AI provider",
    ],
    cta: "Start Pro",
    href: "/sign-up",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact us",
    description: "For organizations with compliance, SSO, and audit requirements.",
    features: [
      "Everything in Pro",
      "SSO / SAML",
      "Audit logs",
      "Private deployment",
      "SLA & dedicated support",
      "Custom AI model routing",
    ],
    cta: "Contact sales",
    href: "#enterprise",
    highlight: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="section-shell">
      <div className="container">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, transparent pricing."
          description="Start free. Scale when your team needs architecture intelligence at production velocity."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`relative flex flex-col rounded-2xl border p-6 shadow-sm ${
                plan.highlight
                  ? "border-teal bg-navy text-cream"
                  : "border-border bg-cream/80"
              }`}
            >
              {plan.highlight ? (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-teal px-4 py-1 text-xs font-bold text-white">
                  Most popular
                </span>
              ) : null}

              <div>
                <p className={`text-xs font-bold uppercase tracking-[0.28em] ${plan.highlight ? "text-teal-50" : "text-muted"}`}>
                  {plan.name}
                </p>
                <div className="mt-3 flex items-end gap-2">
                  <span className={`font-serif text-5xl font-bold ${plan.highlight ? "text-cream" : "text-navy"}`}>
                    {plan.price}
                  </span>
                  <span className={`mb-1 text-sm ${plan.highlight ? "text-cream/60" : "text-muted"}`}>
                    {plan.period}
                  </span>
                </div>
                <p className={`mt-3 text-sm leading-6 ${plan.highlight ? "text-cream/70" : "text-muted"}`}>
                  {plan.description}
                </p>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check className={`h-4 w-4 shrink-0 ${plan.highlight ? "text-teal-50" : "text-teal"}`} />
                    <span className={plan.highlight ? "text-cream/80" : "text-navy/80"}>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className="mt-8 w-full justify-center"
                variant={plan.highlight ? "teal" : "secondary"}
              >
                <Link href={plan.href as Route}>{plan.cta}</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
