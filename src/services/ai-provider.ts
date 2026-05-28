import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";

type ProviderMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type AiProvider = {
  complete(messages: ProviderMessage[]): Promise<string>;
};

export function createAiProvider(): AiProvider {
  if (process.env.AI_PROVIDER === "anthropic" && process.env.ANTHROPIC_API_KEY) {
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    return {
      async complete(messages) {
        const system = messages.find((message) => message.role === "system")?.content;
        const userMessages: Array<{ role: "user" | "assistant"; content: string }> = messages
          .filter((message) => message.role !== "system")
          .map((message) => ({
            role: message.role === "assistant" ? "assistant" : "user",
            content: message.content,
          }));

        const response = await anthropic.messages.create({
          model: "claude-sonnet-4-5",
          max_tokens: 700,
          system,
          messages: userMessages,
        });

        return response.content
          .map((block) => ("text" in block ? block.text : ""))
          .join("\n")
          .trim();
      },
    };
  }

  if (process.env.OPENAI_API_KEY) {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    return {
      async complete(messages) {
        const response = await openai.chat.completions.create({
          model: "gpt-4.1-mini",
          temperature: 0.2,
          messages,
        });

        return response.choices[0]?.message.content?.trim() ?? "";
      },
    };
  }

  return {
    async complete(messages) {
      const latest = messages.at(-1)?.content ?? "";
      return deterministicRepoAnswer(latest);
    },
  };
}

export function deterministicRepoAnswer(question: string) {
  const lower = question.toLowerCase();

  if (lower.includes("auth")) {
    return "OAuth callbacks create sessions, then workspace policies validate repository access before API routes read analysis records. I would centralize that policy in a server-only helper so every route uses the same authorization path.";
  }

  if (lower.includes("index") || lower.includes("database")) {
    return "The highest-impact database fix is adding compound indexes for repositoryId plus createdAt and repositoryId plus severity. That matches the dashboard and report queries and reduces scan risk as issue volume grows.";
  }

  if (lower.includes("component") || lower.includes("react")) {
    return "The dashboard command surface should be split into data orchestration, graph visualization, issue list, and recommendations. That keeps client state local and makes future refactors less brittle.";
  }

  return "This repository looks shippable after tightening route boundaries, indexing report lookups, consolidating auth policy checks, and caching deterministic AI reports by analysis id and model version.";
}
