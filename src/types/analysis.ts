export type Severity = "critical" | "high" | "medium" | "low";

export type RepoIssue = {
  id: string;
  path: string;
  title: string;
  description: string;
  severity: Severity;
  category: "architecture" | "security" | "performance" | "seo" | "quality";
  fix: string;
};

export type GraphNode = {
  id: string;
  label: string;
  type: "route" | "component" | "service" | "database" | "auth" | "ai";
  x: number;
  y: number;
};

export type GraphEdge = {
  from: string;
  to: string;
  strength: number;
};

export type AnalysisResult = {
  repositoryId: string;
  repositoryName: string;
  summary: string;
  productionScore: number;
  securityScore: number;
  scalabilityScore: number;
  aiQualityScore: number;
  duplicatedLogic: number;
  oversizedComponents: number;
  missingIndexes: number;
  filesScanned: number;
  framework: string;
  language: string;
  issues: RepoIssue[];
  recommendations: string[];
  folderTree: FolderNode[];
  graph: {
    nodes: GraphNode[];
    edges: GraphEdge[];
  };
  readmeMarkdown: string;
  generatedAt: string;
};

export type FolderNode = {
  name: string;
  type: "folder" | "file";
  children?: FolderNode[];
  risk?: "low" | "medium" | "high";
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
};

export type DashboardTab =
  | "overview"
  | "architecture"
  | "security"
  | "suggestions"
  | "chat"
  | "debt"
  | "import"
  | "settings";
