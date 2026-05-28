"use client";

import { motion } from "framer-motion";
import { Bot, UserRound } from "lucide-react";

import { SectionHeading } from "./section-heading";

const answer =
  "OAuth callbacks create sessions, then workspace policies validate repository access.";

export function RepoChatSection() {
  return (
    <section className="section-shell">
      <div className="container">
        <SectionHeading
          eyebrow="Repo-aware AI chat"
          title="Ask architecture questions in plain English."
          description="The assistant responds from repository context, not generic code review guesses."
        />

        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-border bg-cream/80 p-4 shadow-soft">
          <div className="rounded-xl border border-border bg-white/50 p-5">
            <div className="flex justify-end gap-3">
              <div className="rounded-xl bg-navy p-4 text-sm font-medium leading-6 text-cream">
                How does auth work?
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy/10 text-navy">
                <UserRound className="h-5 w-5" />
              </span>
            </div>
            <div className="mt-5 flex gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-teal/10 text-teal">
                <Bot className="h-5 w-5" />
              </span>
              <div className="rounded-xl border border-border bg-cream/80 p-4 text-sm leading-7 text-navy">
                <TypingText text={answer} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TypingText({ text }: { text: string }) {
  return (
    <span>
      {text.split("").map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.015 }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  );
}
