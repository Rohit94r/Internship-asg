"use client";

import { FileSpreadsheet, Loader2, X } from "lucide-react";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useDashboardStore } from "@/store/dashboard-store";
import type { AnalysisResult } from "@/types/analysis";

type ParsedRow = Record<string, string>;

function parseCSV(text: string): ParsedRow[] {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
  return lines.slice(1).flatMap((line) => {
    const values = line.split(",").map((v) => v.trim().replace(/^"|"$/g, ""));
    if (values.every((v) => !v)) return [];
    return [Object.fromEntries(headers.map((h, i) => [h, values[i] ?? ""]))] as ParsedRow[];
  });
}

function rowsToPartial(rows: ParsedRow[]): Partial<AnalysisResult> {
  const first = rows[0] ?? {};
  const safeInt = (v: string | undefined, fallback: number) => {
    const n = parseInt(v ?? "", 10);
    return isNaN(n) ? fallback : Math.min(100, Math.max(0, n));
  };
  return {
    repositoryName: first.repositoryName ?? first.name ?? first.repo ?? "csv-import",
    framework: first.framework ?? "Unknown",
    language: first.language ?? "Unknown",
    filesScanned: parseInt(first.filesScanned ?? first.files ?? "0", 10) || rows.length,
    productionScore: safeInt(first.productionScore ?? first.production, 70),
    securityScore: safeInt(first.securityScore ?? first.security, 70),
    scalabilityScore: safeInt(first.scalabilityScore ?? first.scalability, 70),
    aiQualityScore: safeInt(first.aiQualityScore ?? first.aiQuality, 70),
    summary: first.summary ?? `Imported ${rows.length} row(s) from CSV.`,
  };
}

export function CSVImport({ onClose }: { onClose?: () => void }) {
  const setAnalysis = useDashboardStore((s) => s.setAnalysis);
  const currentAnalysis = useDashboardStore((s) => s.analysis);
  const [status, setStatus] = useState<"idle" | "parsing" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState<ParsedRow[]>([]);

  const processFile = useCallback(
    async (file: File) => {
      setStatus("parsing");
      setMessage("");
      setPreview([]);
      try {
        if (!file.name.toLowerCase().endsWith(".csv")) throw new Error("Only .csv files are supported.");
        if (file.size > 2 * 1024 * 1024) throw new Error("CSV must be under 2MB.");
        const text = await file.text();
        const rows = parseCSV(text);
        if (rows.length === 0) throw new Error("No valid rows found. Check the CSV has a header row and data.");
        setPreview(rows.slice(0, 3));
        setAnalysis({ ...currentAnalysis, ...rowsToPartial(rows), generatedAt: new Date().toISOString() });
        setStatus("done");
        setMessage(`Imported ${rows.length} row(s) from "${file.name}".`);
      } catch (err) {
        setStatus("error");
        setMessage(err instanceof Error ? err.message : "CSV parsing failed.");
      }
    },
    [currentAnalysis, setAnalysis],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "text/csv": [".csv"], "text/plain": [".csv"] },
    maxFiles: 1,
    onDrop: ([file]) => file && processFile(file),
  });

  return (
    <div className="rounded-xl border border-border bg-cream/80 p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-teal/10 text-teal">
            <FileSpreadsheet className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-semibold text-navy">CSV Import</h3>
            <p className="text-xs text-muted">Import project metadata or repository configs</p>
          </div>
        </div>
        {onClose ? (
          <button onClick={onClose} className="rounded-full p-1 text-muted hover:text-navy">
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <div
        {...getRootProps()}
        className={cn(
          "mt-4 flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border bg-white/40 p-5 text-center transition",
          isDragActive && "border-teal bg-teal/5",
          status === "parsing" && "pointer-events-none opacity-60",
        )}
      >
        <input {...getInputProps()} />
        {status === "parsing" ? (
          <Loader2 className="h-7 w-7 animate-spin text-teal" />
        ) : (
          <FileSpreadsheet className="h-7 w-7 text-teal" />
        )}
        <p className="mt-2 text-sm font-semibold text-navy">
          {isDragActive ? "Drop CSV here" : "Drop CSV or click to browse"}
        </p>
        <p className="mt-1 text-xs text-muted">
          Columns: repositoryName, productionScore, securityScore, scalabilityScore, framework, language
        </p>
      </div>

      {message ? (
        <div
          className={cn(
            "mt-3 rounded-xl border p-3 text-sm font-medium",
            status === "done"
              ? "border-success/20 bg-success/10 text-success"
              : "border-danger/20 bg-danger/10 text-danger",
          )}
        >
          {message}
        </div>
      ) : null}

      {preview.length > 0 ? (
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-xs">
            <thead className="bg-cream/80">
              <tr>
                {Object.keys(preview[0]).map((h) => (
                  <th key={h} className="px-3 py-2 text-left font-bold text-navy/70">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {preview.map((row, i) => (
                <tr key={i} className="border-t border-border">
                  {Object.values(row).map((v, j) => (
                    <td key={j} className="px-3 py-2 text-muted">{v || "—"}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="px-3 py-2 text-xs text-muted">Showing first {preview.length} row(s)</p>
        </div>
      ) : null}

      {status === "done" ? (
        <Button
          variant="secondary"
          className="mt-3 w-full"
          onClick={() => { setStatus("idle"); setMessage(""); setPreview([]); }}
        >
          Import another file
        </Button>
      ) : null}
    </div>
  );
}
