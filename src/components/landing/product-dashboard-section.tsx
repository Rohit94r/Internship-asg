"use client";

import { AlertCircle, Code2, GitCompareArrows, Shield } from "lucide-react";

import { RepoGraph } from "@/components/architecture/repo-graph";
import { FolderTree } from "@/components/dashboard/folder-tree";
import { IssueCard } from "@/components/dashboard/issue-card";
import { RecommendationList } from "@/components/dashboard/recommendation-list";
import { ScoreCard } from "@/components/dashboard/score-card";
import { RepoChat } from "@/components/repo-chat/repo-chat";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { demoAnalysis } from "@/lib/constants";

import { SectionHeading } from "./section-heading";

export function ProductDashboardSection() {
  return (
    <section id="live-dashboard" className="section-shell border-y border-border bg-cream/40">
      <div className="container">
        <SectionHeading
          eyebrow="Live product dashboard"
          title="One command center for architecture, risk, and repo-aware AI."
          description="The dashboard is interactive, responsive, and backed by the same typed analysis contract used by the API routes."
        />

        <div className="glass-panel mt-12 rounded-2xl p-4 sm:p-6">
          <Tabs defaultValue="overview">
            <div className="overflow-x-auto pb-2">
              <TabsList>
                <TabsTrigger value="overview">
                  <Code2 className="h-4 w-4" />
                  Overview
                </TabsTrigger>
                <TabsTrigger value="architecture">
                  <GitCompareArrows className="h-4 w-4" />
                  Architecture
                </TabsTrigger>
                <TabsTrigger value="security">
                  <Shield className="h-4 w-4" />
                  Security
                </TabsTrigger>
                <TabsTrigger value="chat">
                  <AlertCircle className="h-4 w-4" />
                  Repo Chat
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="overview">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <ScoreCard label="Production Score" score={demoAnalysis.productionScore} detail="Release confidence across code, APIs, and deployment hygiene." />
                <ScoreCard label="Security Score" score={demoAnalysis.securityScore} tone="warning" detail="Sensitive routes, auth duplication, and permission consistency." />
                <ScoreCard label="Scalability Score" score={demoAnalysis.scalabilityScore} tone="violet" detail="Indexes, caching, dependency flow, and service boundaries." />
                <ScoreCard label="AI Quality" score={demoAnalysis.aiQualityScore} tone="navy" detail="Generated-code structure, repetition, and maintainability." />
              </div>
              <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
                <RepoGraph analysis={demoAnalysis} compact />
                <RecommendationList items={demoAnalysis.recommendations.slice(0, 4)} />
              </div>
            </TabsContent>

            <TabsContent value="architecture">
              <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
                <RepoGraph analysis={demoAnalysis} />
                <FolderTree nodes={demoAnalysis.folderTree} />
              </div>
            </TabsContent>

            <TabsContent value="security">
              <div className="grid gap-4 lg:grid-cols-3">
                {demoAnalysis.issues.slice(0, 3).map((issue) => (
                  <IssueCard key={issue.id} issue={issue} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="chat">
              <RepoChat compact />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
