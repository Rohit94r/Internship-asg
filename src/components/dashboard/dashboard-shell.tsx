"use client";

import {
  BrainCircuit,
  Bug,
  FileSpreadsheet,
  FolderTree as FolderTreeIcon,
  LockKeyhole,
  MessageSquareText,
  Network,
  Settings,
} from "lucide-react";

import { RepoGraph } from "@/components/architecture/repo-graph";
import { RepoChat } from "@/components/repo-chat/repo-chat";
import { CSVImport } from "@/components/upload/csv-import";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDashboardStore } from "@/store/dashboard-store";

import { FolderTree } from "./folder-tree";
import { IssueCard } from "./issue-card";
import { ReadmeGenerator } from "./readme-generator";
import { RecommendationList } from "./recommendation-list";
import { RepoUpload } from "./repo-upload";
import { ScoreCard } from "./score-card";

const tabs = [
  { value: "overview", label: "Overview", icon: BrainCircuit },
  { value: "architecture", label: "Architecture", icon: Network },
  { value: "security", label: "Security", icon: LockKeyhole },
  { value: "suggestions", label: "AI Suggestions", icon: Bug },
  { value: "chat", label: "Repo Chat", icon: MessageSquareText },
  { value: "debt", label: "Technical Debt", icon: FolderTreeIcon },
  { value: "import", label: "CSV Import", icon: FileSpreadsheet },
  { value: "settings", label: "Settings", icon: Settings },
] as const;

export function DashboardShell() {
  const analysis = useDashboardStore((state) => state.analysis);
  const activeTab = useDashboardStore((state) => state.activeTab);
  const setActiveTab = useDashboardStore((state) => state.setActiveTab);

  return (
    <main className="min-h-screen bg-background">
      <div className="fine-grid border-b border-border bg-cream/60">
        <div className="container py-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Badge variant="teal">Repository Intelligence</Badge>
              <h1 className="mt-4 font-serif text-4xl text-navy sm:text-5xl">
                ExplainMyCode AI Dashboard
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
                Upload a repo, validate architecture, inspect production readiness, and chat with a repo-aware AI assistant.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-cream/80 p-4 text-sm shadow-sm">
              <p className="font-semibold text-navy">{analysis.repositoryName}</p>
              <p className="mt-1 text-muted">
                {analysis.framework} / {analysis.filesScanned} files scanned
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container space-y-6 py-8">
        <RepoUpload />

        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as typeof activeTab)}
          className="w-full"
        >
          <div className="overflow-x-auto pb-2">
            <TabsList>
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <TabsTrigger key={tab.value} value={tab.value}>
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>

          <TabsContent value="overview">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <ScoreCard label="Production Score" score={analysis.productionScore} detail="Launch readiness across architecture, edge cases, and deploy hygiene." />
              <ScoreCard label="Security Score" score={analysis.securityScore} tone="warning" detail="Auth boundaries, sensitive routes, and policy consistency." />
              <ScoreCard label="Scalability Score" score={analysis.scalabilityScore} tone="violet" detail="Indexes, caching, service boundaries, and data flow." />
              <ScoreCard label="AI Quality" score={analysis.aiQualityScore} tone="navy" detail="Generated-code duplication, component size, and repo structure." />
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
              <RepoGraph analysis={analysis} />
              <RecommendationList items={analysis.recommendations} />
            </div>
          </TabsContent>

          <TabsContent value="architecture">
            <div className="grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
              <RepoGraph analysis={analysis} />
              <FolderTree nodes={analysis.folderTree} />
            </div>
          </TabsContent>

          <TabsContent value="security">
            <div className="grid gap-4 lg:grid-cols-2">
              {analysis.issues
                .filter((issue) => issue.category === "security" || issue.title.toLowerCase().includes("auth"))
                .concat(analysis.issues.slice(0, 2))
                .slice(0, 4)
                .map((issue) => (
                  <IssueCard key={issue.id} issue={issue} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="suggestions">
            <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
              <RecommendationList items={analysis.recommendations} />
              <ReadmeGenerator analysis={analysis} />
            </div>
          </TabsContent>

          <TabsContent value="chat">
            <RepoChat />
          </TabsContent>

          <TabsContent value="debt">
            <div className="grid gap-4 lg:grid-cols-2">
              {analysis.issues.map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="import">
            <div className="max-w-2xl">
              <CSVImport />
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <div className="max-w-2xl space-y-4">
              <div className="rounded-xl border border-border bg-cream/80 p-5 shadow-sm">
                <h3 className="font-semibold text-navy">Repository</h3>
                <p className="mt-1 text-sm text-muted">Currently analyzing: <span className="font-medium text-navy">{analysis.repositoryName}</span></p>
                <p className="mt-1 text-sm text-muted">Framework: {analysis.framework} &middot; Language: {analysis.language} &middot; Files: {analysis.filesScanned}</p>
              </div>
              <div className="rounded-xl border border-border bg-cream/80 p-5 shadow-sm">
                <h3 className="font-semibold text-navy">Analysis mode</h3>
                <p className="mt-1 text-sm text-muted">Running in deterministic demo mode. Add <code className="rounded bg-border px-1 py-0.5 text-xs">DATABASE_URL</code>, Clerk keys, and AI provider keys to enable live analysis.</p>
              </div>
              <div className="rounded-xl border border-border bg-cream/80 p-5 shadow-sm">
                <h3 className="font-semibold text-navy">PWA</h3>
                <p className="mt-1 text-sm text-muted">ExplainMyCode AI is installable as a Progressive Web App. Use your browser&apos;s install prompt or add to home screen.</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
