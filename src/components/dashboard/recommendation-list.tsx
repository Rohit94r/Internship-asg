import { CheckCircle2 } from "lucide-react";

export function RecommendationList({ items }: { items: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-cream/80 p-4 shadow-sm">
      <h3 className="font-semibold text-navy">AI recommendations</h3>
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <div key={item} className="flex gap-3 rounded-lg bg-white/50 p-3">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
            <p className="text-sm leading-6 text-muted">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
