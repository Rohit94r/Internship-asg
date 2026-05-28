"use client";

import { useMutation } from "@tanstack/react-query";
import { Copy, FileText, Loader2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { AnalysisResult } from "@/types/analysis";

export function ReadmeGenerator({ analysis }: { analysis: AnalysisResult }) {
  const [markdown, setMarkdown] = useState(analysis.readmeMarkdown);
  const [copied, setCopied] = useState(false);

  const mutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/readme", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ analysis }),
      });

      if (!response.ok) {
        throw new Error("README generation failed");
      }

      return (await response.json()) as { markdown: string };
    },
    onSuccess: (data) => setMarkdown(data.markdown),
  });

  return (
    <div className="rounded-xl border border-border bg-cream/80 p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-navy">README generator</h3>
          <p className="mt-1 text-sm text-muted">Architecture-aware markdown draft.</p>
        </div>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => mutation.mutate()}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <FileText className="h-4 w-4" />
          )}
          Generate
        </Button>
      </div>
      <pre className="mt-4 max-h-64 overflow-auto rounded-xl border border-border bg-white/70 p-4 text-xs leading-6 text-navy">
        {markdown}
      </pre>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="mt-3"
        onClick={async () => {
          await navigator.clipboard.writeText(markdown);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1200);
        }}
      >
        <Copy className="h-4 w-4" />
        {copied ? "Copied" : "Copy markdown"}
      </Button>
    </div>
  );
}
