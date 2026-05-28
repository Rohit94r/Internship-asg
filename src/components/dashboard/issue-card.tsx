import { ArrowRight, ShieldAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { RepoIssue, Severity } from "@/types/analysis";

const severityVariant: Record<Severity, "danger" | "warning" | "teal" | "success"> = {
  critical: "danger",
  high: "danger",
  medium: "warning",
  low: "teal",
};

export function IssueCard({ issue }: { issue: RepoIssue }) {
  return (
    <article className="group rounded-xl border border-border bg-cream/80 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-teal/25 hover:bg-white/80">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-1 rounded-full bg-navy/10 p-2 text-navy">
            <ShieldAlert className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-mono text-xs text-muted">{issue.path}</p>
            <h3 className="mt-2 text-base font-semibold text-navy">{issue.title}</h3>
          </div>
        </div>
        <Badge variant={severityVariant[issue.severity]}>{issue.severity}</Badge>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">{issue.description}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="line-clamp-1 text-sm font-medium text-navy/80">{issue.fix}</p>
        <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-teal">
          See Fix
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
