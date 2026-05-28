import JSZip from "jszip";
import { nanoid } from "nanoid";

import { demoAnalysis } from "@/lib/constants";
import { clampScore } from "@/lib/utils";
import type { AnalysisResult, FolderNode, RepoIssue } from "@/types/analysis";

import { generateReadmeMarkdown } from "./readme-generator";

const codeExtensions = new Set([
  "ts",
  "tsx",
  "js",
  "jsx",
  "mjs",
  "cjs",
  "css",
  "scss",
  "prisma",
  "json",
  "md",
  "sql",
]);

type ZipFileSummary = {
  path: string;
  size: number;
  extension: string;
};

export async function analyzeZipFile(file: File): Promise<AnalysisResult> {
  if (!file.name.toLowerCase().endsWith(".zip")) {
    throw new Error("Upload a .zip repository archive.");
  }

  if (file.size === 0) {
    throw new Error("The uploaded repository archive is empty.");
  }

  if (file.size > 30 * 1024 * 1024) {
    throw new Error("Repository ZIP is too large for the demo analyzer. Keep it below 30MB.");
  }

  let zip: JSZip;
  try {
    zip = await JSZip.loadAsync(await file.arrayBuffer());
  } catch {
    throw new Error("The ZIP archive is malformed or could not be read.");
  }

  const files = Object.values(zip.files)
    .filter((entry) => !entry.dir && !isIgnoredPath(entry.name))
    .map((entry) => ({
      path: entry.name,
      size: Math.max(
        0,
        (entry as unknown as { _data?: { uncompressedSize?: number } })._data
          ?.uncompressedSize ?? 0,
      ),
      extension: getExtension(entry.name),
    }))
    .filter((entry) => codeExtensions.has(entry.extension));

  if (files.length === 0) {
    throw new Error("No supported source files were found in this repository.");
  }

  return simulateAnalysis({
    repositoryName: normalizeRepoName(file.name.replace(/\.zip$/i, "")),
    files,
  });
}

export function analyzeGitHubUrl(url: string): AnalysisResult {
  if (!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(url.trim())) {
    throw new Error("Enter a valid GitHub repository URL.");
  }

  const repositoryName = url.trim().split("/").filter(Boolean).at(-1) ?? "github-repo";
  return simulateAnalysis({
    repositoryName,
    files: [
      { path: "src/app/layout.tsx", size: 1800, extension: "tsx" },
      { path: "src/app/api/analyze/route.ts", size: 3200, extension: "ts" },
      { path: "src/components/dashboard/overview.tsx", size: 17500, extension: "tsx" },
      { path: "src/components/dashboard/repo-chat.tsx", size: 8100, extension: "tsx" },
      { path: "src/services/ai.ts", size: 5600, extension: "ts" },
      { path: "prisma/schema.prisma", size: 4200, extension: "prisma" },
      { path: "next.config.ts", size: 900, extension: "ts" },
    ],
  });
}

export function getDemoAnalysis() {
  return demoAnalysis;
}

function simulateAnalysis({
  repositoryName,
  files,
}: {
  repositoryName: string;
  files: ZipFileSummary[];
}): AnalysisResult {
  const totalSizeKb = Math.round(
    files.reduce((sum, file) => sum + file.size, 0) / 1024,
  );
  const hasPrisma = files.some((file) => file.path.endsWith("schema.prisma"));
  const hasApiRoutes = files.some((file) => file.path.includes("/api/"));
  const hasAppRouter = files.some((file) => file.path.includes("app/"));
  const hasPackageJson = files.some((file) => file.path.endsWith("package.json"));
  const largeComponents = files.filter(
    (file) => file.extension === "tsx" && file.size > 12000,
  ).length;
  const serviceFiles = files.filter((file) => file.path.includes("service")).length;
  const apiFiles = files.filter((file) => file.path.includes("/api/")).length;
  const duplicatedLogic = Math.max(1, Math.round(apiFiles * 0.6 + largeComponents));
  const missingIndexes = hasPrisma ? 2 + Math.min(3, apiFiles) : 1;

  const productionScore = clampScore(
    76 + (hasPackageJson ? 4 : -8) + (hasAppRouter ? 5 : -4) - largeComponents * 3,
  );
  const securityScore = clampScore(74 + (hasApiRoutes ? -3 : 4) + (serviceFiles ? 4 : -5));
  const scalabilityScore = clampScore(78 + (hasPrisma ? 4 : -2) - duplicatedLogic * 2);
  const aiQualityScore = clampScore(82 - largeComponents * 2 + Math.min(8, serviceFiles * 2));

  const issues: RepoIssue[] = [
    {
      id: nanoid(),
      path: pickPath(files, "api") ?? "src/app/api/reports/route.ts",
      title: "API route logic should move behind a repository service boundary",
      description:
        "The analyzer found request handlers carrying validation, persistence, and response shaping in one layer.",
      severity: apiFiles > 3 ? "high" : "medium",
      category: "architecture",
      fix: "Create typed service modules and keep route handlers focused on parsing and responses.",
    },
    {
      id: nanoid(),
      path: pickPath(files, "schema.prisma") ?? "prisma/schema.prisma",
      title: "Database access pattern needs production indexes",
      description:
        "Repository and report screens commonly query by repositoryId, severity, and createdAt.",
      severity: missingIndexes > 2 ? "high" : "medium",
      category: "performance",
      fix: "Add compound indexes for the highest-traffic list and report queries.",
    },
    {
      id: nanoid(),
      path:
        files.find((file) => file.extension === "tsx" && file.size > 12000)?.path ??
        "src/components/dashboard/command-center.tsx",
      title: "Oversized React component reduces refactor safety",
      description:
        "A large component appears to mix orchestration, interaction state, and visual rendering.",
      severity: largeComponents > 1 ? "high" : "medium",
      category: "quality",
      fix: "Split query state, tab state, and presentational widgets into separate modules.",
    },
    {
      id: nanoid(),
      path: pickPath(files, "layout") ?? "src/app/layout.tsx",
      title: "SEO metadata should be expanded for production launch",
      description:
        "Core metadata exists, but richer OG, sitemap, robots, and schema coverage should be verified.",
      severity: "low",
      category: "seo",
      fix: "Add route metadata, Open Graph images, robots, sitemap, and structured software schema.",
    },
  ];

  const result: AnalysisResult = {
    repositoryId: `repo_${nanoid(8)}`,
    repositoryName,
    summary:
      `ExplainMyCode AI found a workable product foundation across ${totalSizeKb}KB of source with production risks around route boundaries, component size, indexing, and generated-code repetition.`,
    productionScore,
    securityScore,
    scalabilityScore,
    aiQualityScore,
    duplicatedLogic,
    oversizedComponents: largeComponents,
    missingIndexes,
    filesScanned: files.length,
    framework: hasAppRouter ? "Next.js App Router" : "Unknown TypeScript web app",
    language: files.some((file) => file.extension === "tsx" || file.extension === "ts")
      ? "TypeScript"
      : "Mixed",
    issues,
    recommendations: [
      "Create a service layer for repository, report, and chat operations.",
      "Add typed API response helpers and shared zod request contracts.",
      "Move repeated auth and workspace policy checks into server-only helpers.",
      "Break large client components into small dashboard widgets.",
      "Cache deterministic AI report generation by analysis and model version.",
    ],
    folderTree: buildFolderTree(files.slice(0, 48)),
    graph: demoAnalysis.graph,
    readmeMarkdown: "",
    generatedAt: new Date().toISOString(),
  };

  result.readmeMarkdown = generateReadmeMarkdown(result);
  return result;
}

function buildFolderTree(files: ZipFileSummary[]): FolderNode[] {
  const root: FolderNode[] = [];

  for (const file of files) {
    const parts = file.path.split("/").filter(Boolean).slice(0, 5);
    let current = root;
    parts.forEach((part, index) => {
      const type = index === parts.length - 1 ? "file" : "folder";
      let node = current.find((child) => child.name === part);

      if (!node) {
        node = {
          name: part,
          type,
          risk: file.size > 12000 ? "high" : file.size > 6000 ? "medium" : "low",
          children: type === "folder" ? [] : undefined,
        };
        current.push(node);
      }

      if (node.children) current = node.children;
    });
  }

  return root.slice(0, 8);
}

function pickPath(files: ZipFileSummary[], includes: string) {
  return files.find((file) => file.path.includes(includes))?.path;
}

function getExtension(path: string) {
  return path.split(".").pop()?.toLowerCase() ?? "";
}

function isIgnoredPath(path: string) {
  return /(^|\/)(node_modules|\.next|dist|build|coverage|\.git)\//.test(path);
}

function normalizeRepoName(name: string) {
  return name
    .trim()
    .replace(/[^\w.-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}
