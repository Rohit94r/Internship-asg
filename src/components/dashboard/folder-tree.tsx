import { FileCode2, Folder, FolderOpen } from "lucide-react";

import { cn } from "@/lib/utils";
import type { FolderNode } from "@/types/analysis";

export function FolderTree({ nodes }: { nodes: FolderNode[] }) {
  return (
    <div className="rounded-xl border border-border bg-cream/80 p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-navy">Folder structure</h3>
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
          Risk map
        </span>
      </div>
      <div className="space-y-1">{nodes.map((node) => renderNode(node, 0))}</div>
    </div>
  );
}

function renderNode(node: FolderNode, depth: number) {
  const Icon = node.type === "folder" ? (depth === 0 ? FolderOpen : Folder) : FileCode2;

  return (
    <div key={`${node.name}-${depth}`}>
      <div
        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-navy/80"
        style={{ paddingLeft: `${depth * 14 + 8}px` }}
      >
        <Icon className="h-4 w-4 text-teal" />
        <span className="truncate">{node.name}</span>
        {node.risk ? (
          <span
            className={cn(
              "ml-auto h-2 w-2 rounded-full",
              node.risk === "high"
                ? "bg-danger"
                : node.risk === "medium"
                  ? "bg-warning"
                  : "bg-success",
            )}
          />
        ) : null}
      </div>
      {node.children?.map((child) => renderNode(child, depth + 1))}
    </div>
  );
}
