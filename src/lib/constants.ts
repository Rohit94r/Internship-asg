import type { AnalysisResult, RepoIssue } from "@/types/analysis";

export const siteConfig = {
  name: "ExplainMyCode AI",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  description:
    "AI architecture intelligence, repository validation, and production-readiness scoring for modern AI-generated codebases.",
  nav: [
    { label: "Features", href: "#features" },
    { label: "Docs", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Enterprise", href: "#enterprise" },
    { label: "Blog", href: "#blog" },
  ],
};

export const trustedCompanies = [
  "Vercel",
  "Supabase",
  "OpenAI",
  "Neon",
  "Retool",
  "NVIDIA",
  "Linear",
  "PostHog",
  "Brex",
  "Mintlify",
];

export const featureCards = [
  "Repo Intelligence",
  "Architecture Graph",
  "Security Analysis",
  "SEO Validation",
  "AI README Generator",
  "Technical Debt Scanner",
  "AI Refactor Suggestions",
  "Merge Readiness",
  "Dependency Analysis",
  "AI Documentation",
  "Folder Structure Validation",
  "Performance Recommendations",
];

export const problemCards = [
  "Duplicated backend logic",
  "Broken auth patterns",
  "Oversized components",
  "SEO problems",
  "Architecture drift",
  "Security issues",
];

export const showcaseIssues: RepoIssue[] = [
  {
    id: "auth-guards",
    path: "src/app/(workspace)/settings/page.tsx",
    title: "Repeated auth guard branches across workspace routes",
    description:
      "Four routes duplicate policy checks instead of using a shared authorization boundary.",
    severity: "high",
    category: "architecture",
    fix: "Extract a workspace policy helper and cache the session scope at the layout boundary.",
  },
  {
    id: "db-indexes",
    path: "prisma/schema.prisma",
    title: "Missing compound index for repository issue lookups",
    description:
      "Issue queries filter by repositoryId and severity but the schema only indexes repositoryId.",
    severity: "medium",
    category: "performance",
    fix: "Add @@index([repositoryId, severity]) and backfill production migrations.",
  },
  {
    id: "api-duplication",
    path: "src/app/api/reports/[id]/route.ts",
    title: "API route duplicates validation and response shaping",
    description:
      "Three report endpoints reimplement the same zod parsing and error format.",
    severity: "medium",
    category: "quality",
    fix: "Move parsing into a shared route contract and return typed ApiResponse values.",
  },
];

export const demoAnalysis: AnalysisResult = {
  repositoryId: "repo_demo_lovable",
  repositoryName: "lovable-saas-starter",
  summary:
    "The repository is close to production-ready, with strong UI composition and a few backend boundaries that need consolidation before scale.",
  productionScore: 84,
  securityScore: 78,
  scalabilityScore: 81,
  aiQualityScore: 88,
  duplicatedLogic: 7,
  oversizedComponents: 4,
  missingIndexes: 3,
  filesScanned: 214,
  framework: "Next.js App Router",
  language: "TypeScript",
  issues: [
    ...showcaseIssues,
    {
      id: "oversized-component",
      path: "src/components/dashboard/command-center.tsx",
      title: "Dashboard component exceeds maintainability threshold",
      description:
        "A 612-line client component mixes data fetching, tabs, chart rendering, and mutation state.",
      severity: "high",
      category: "quality",
      fix: "Split data orchestration from visual widgets and move tab state into a small store.",
    },
    {
      id: "cache-layer",
      path: "src/services/reports.ts",
      title: "Report generation bypasses cache boundary",
      description:
        "AI report requests are deterministic for the same analysis but always call the provider.",
      severity: "medium",
      category: "performance",
      fix: "Cache report artifacts by analysisId, report type, and model version.",
    },
  ],
  recommendations: [
    "Introduce a repository service layer between route handlers and Prisma.",
    "Move repeated auth checks into a single policy helper with typed workspace scope.",
    "Add database indexes for repositoryId plus severity and repositoryId plus createdAt.",
    "Split dashboard command center into query, graph, and issue-list modules.",
    "Generate README sections from the same analysis contract used by the UI.",
  ],
  folderTree: [
    {
      name: "src",
      type: "folder",
      children: [
        {
          name: "app",
          type: "folder",
          children: [
            { name: "api", type: "folder", risk: "medium" },
            { name: "dashboard", type: "folder", risk: "low" },
            { name: "layout.tsx", type: "file", risk: "low" },
          ],
        },
        {
          name: "components",
          type: "folder",
          children: [
            { name: "dashboard", type: "folder", risk: "high" },
            { name: "ui", type: "folder", risk: "low" },
          ],
        },
        { name: "services", type: "folder", risk: "medium" },
        { name: "lib", type: "folder", risk: "low" },
      ],
    },
    { name: "prisma", type: "folder", risk: "medium" },
  ],
  graph: {
    nodes: [
      { id: "routes", label: "API Routes", type: "route", x: 14, y: 28 },
      { id: "auth", label: "Auth Policy", type: "auth", x: 38, y: 16 },
      { id: "ui", label: "Dashboard UI", type: "component", x: 62, y: 28 },
      { id: "services", label: "Repo Services", type: "service", x: 43, y: 52 },
      { id: "db", label: "Postgres", type: "database", x: 18, y: 72 },
      { id: "ai", label: "AI Reports", type: "ai", x: 72, y: 72 },
    ],
    edges: [
      { from: "routes", to: "auth", strength: 0.72 },
      { from: "routes", to: "services", strength: 0.88 },
      { from: "ui", to: "services", strength: 0.75 },
      { from: "services", to: "db", strength: 0.93 },
      { from: "services", to: "ai", strength: 0.78 },
      { from: "auth", to: "ui", strength: 0.54 },
    ],
  },
  readmeMarkdown: `# lovable-saas-starter

Production readiness: 84/100

## Architecture
- Next.js App Router frontend and API routes
- Prisma-backed repository and analysis models
- AI report generation through a provider abstraction

## Recommended Fixes
1. Consolidate workspace auth policy checks.
2. Add database indexes for issue lookup paths.
3. Split dashboard client components by responsibility.
`,
  generatedAt: "2026-05-28T00:00:00.000Z",
};
