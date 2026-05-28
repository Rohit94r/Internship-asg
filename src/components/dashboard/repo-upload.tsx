"use client";

import { useMutation } from "@tanstack/react-query";
import { GitBranch, Loader2, UploadCloud } from "lucide-react";
import { FormEvent, useState } from "react";
import { useDropzone } from "react-dropzone";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useDashboardStore } from "@/store/dashboard-store";
import type { AnalysisResult } from "@/types/analysis";

type AnalyzeResponse = {
  analysis?: AnalysisResult;
  error?: string;
};

export function RepoUpload() {
  const setAnalysis = useDashboardStore((state) => state.setAnalysis);
  const [githubUrl, setGithubUrl] = useState("https://github.com/acme/ai-saas-starter");
  const [localError, setLocalError] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: async (payload: FormData | { githubUrl: string } | { mode: "demo" }) => {
      const isFormData = payload instanceof FormData;
      const response = await fetch("/api/repositories/analyze", {
        method: "POST",
        body: isFormData ? payload : JSON.stringify(payload),
        headers: isFormData ? undefined : { "Content-Type": "application/json" },
      });
      const data = (await response.json()) as AnalyzeResponse;

      if (!response.ok || !data.analysis) {
        throw new Error(data.error ?? "Analysis failed");
      }

      return data.analysis;
    },
    onSuccess: (analysis) => {
      setLocalError(null);
      setAnalysis(analysis);
    },
    onError: (error) => {
      setLocalError(error instanceof Error ? error.message : "Analysis failed");
    },
  });

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "application/zip": [".zip"] },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      const [file] = acceptedFiles;
      if (!file) return;
      const formData = new FormData();
      formData.append("file", file);
      mutation.mutate(formData);
    },
  });

  function submitGithub(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    mutation.mutate({ githubUrl });
  }

  return (
    <div className="rounded-xl border border-border bg-cream/80 p-4 shadow-sm backdrop-blur">
      <div className="flex flex-col gap-4 lg:flex-row">
        <div
          {...getRootProps()}
          className={cn(
            "flex min-h-36 flex-1 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border bg-white/40 p-5 text-center transition",
            isDragActive && "border-teal bg-teal/5",
          )}
        >
          <input {...getInputProps()} />
          <UploadCloud className="h-8 w-8 text-teal" />
          <p className="mt-3 font-semibold text-navy">Drop repository ZIP</p>
          <p className="mt-1 text-sm text-muted">Malformed, empty, or unsupported archives return graceful errors.</p>
        </div>

        <form onSubmit={submitGithub} className="flex flex-1 flex-col justify-between gap-4">
          <div>
            <label className="text-sm font-semibold text-navy" htmlFor="githubUrl">
              GitHub repository
            </label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <Input
                id="githubUrl"
                value={githubUrl}
                onChange={(event) => setGithubUrl(event.target.value)}
                placeholder="https://github.com/acme/repo"
              />
              <Button type="submit" disabled={mutation.isPending}>
                {mutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <GitBranch className="h-4 w-4" />
                )}
                Analyze
              </Button>
            </div>
          </div>
          <Button
            type="button"
            variant="secondary"
            onClick={() => mutation.mutate({ mode: "demo" })}
            disabled={mutation.isPending}
          >
            Load demo repository
          </Button>
        </form>
      </div>

      {localError ? (
        <div className="mt-4 rounded-xl border border-danger/20 bg-danger/10 p-3 text-sm font-medium text-danger">
          {localError}
        </div>
      ) : null}
    </div>
  );
}
