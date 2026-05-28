import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ArchitectureLines } from "@/components/animations/architecture-lines";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
  return (
    <section id="enterprise" className="relative overflow-hidden px-4 py-24">
      <ArchitectureLines className="opacity-80" />
      <div className="container relative z-10">
        <div className="rounded-2xl border border-border bg-navy p-8 text-center shadow-soft sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.38em] text-teal-50">
            Production readiness starts here
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl font-serif text-5xl leading-tight text-cream sm:text-6xl">
            Stop shipping technical debt.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-cream/70">
            Give every AI-generated application a real architecture review before customers find the cracks.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="teal">
              <Link href="/dashboard">
                Start now
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href="#pricing">View Pricing</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
