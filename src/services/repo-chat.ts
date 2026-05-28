import type { AnalysisResult, ChatMessage } from "@/types/analysis";

import { createAiProvider } from "./ai-provider";

export async function answerRepoQuestion({
  question,
  analysis,
}: {
  question: string;
  analysis: AnalysisResult;
}): Promise<ChatMessage> {
  const provider = createAiProvider();
  const answer = await provider.complete([
    {
      role: "system",
      content:
        "You are ExplainMyCode AI. Answer with concise repository-aware architecture guidance.",
    },
    {
      role: "user",
      content: `Repository: ${analysis.repositoryName}
Scores: production ${analysis.productionScore}, security ${analysis.securityScore}, scalability ${analysis.scalabilityScore}
Issues: ${analysis.issues.map((issue) => `${issue.title} at ${issue.path}`).join("; ")}

Question: ${question}`,
    },
  ]);

  return {
    id: crypto.randomUUID(),
    role: "assistant",
    content: answer,
    createdAt: new Date().toISOString(),
  };
}
