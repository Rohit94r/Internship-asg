"use client";

import { useMutation } from "@tanstack/react-query";
import { Bot, Loader2, Send, UserRound } from "lucide-react";
import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useDashboardStore } from "@/store/dashboard-store";
import type { ChatMessage } from "@/types/analysis";

const starterMessages: ChatMessage[] = [
  {
    id: "assistant-starter",
    role: "assistant",
    content:
      "Ask me about auth, route boundaries, database indexes, component size, caching, or deployment readiness.",
    createdAt: "2026-05-28T00:00:00.000Z",
  },
];

export function RepoChat({ compact = false }: { compact?: boolean }) {
  const analysis = useDashboardStore((state) => state.analysis);
  const [question, setQuestion] = useState("How does auth work?");
  const [messages, setMessages] = useState<ChatMessage[]>(starterMessages);

  const mutation = useMutation({
    mutationFn: async (content: string) => {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: content, analysis }),
      });

      const data = (await response.json()) as {
        message?: ChatMessage;
        error?: string;
      };

      if (!response.ok || !data.message) {
        throw new Error(data.error ?? "Chat failed");
      }

      return data.message;
    },
    onSuccess: (message) => {
      setMessages((current) => [...current, message]);
    },
    onError: (error) => {
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "I could not answer that repository question.",
          createdAt: new Date().toISOString(),
        },
      ]);
    },
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || mutation.isPending) return;

    setMessages((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmed,
        createdAt: new Date().toISOString(),
      },
    ]);
    setQuestion("");
    mutation.mutate(trimmed);
  }

  return (
    <div className="rounded-xl border border-border bg-cream/80 p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-navy">Repo chat</h3>
          <p className="mt-1 text-sm text-muted">
            Context-aware answers for {analysis.repositoryName}.
          </p>
        </div>
        {mutation.isPending ? (
          <span className="flex items-center gap-2 text-sm font-medium text-teal">
            <Loader2 className="h-4 w-4 animate-spin" />
            Thinking
          </span>
        ) : null}
      </div>

      <div className={compact ? "mt-4 max-h-72 space-y-3 overflow-auto" : "mt-4 h-[360px] space-y-3 overflow-auto pr-1"}>
        {messages.map((message) => {
          const isAssistant = message.role === "assistant";
          const Icon = isAssistant ? Bot : UserRound;
          return (
            <div
              key={message.id}
              className={`flex gap-3 ${isAssistant ? "" : "justify-end"}`}
            >
              {isAssistant ? (
                <span className="mt-1 rounded-full bg-teal/10 p-2 text-teal">
                  <Icon className="h-4 w-4" />
                </span>
              ) : null}
              <div
                className={
                  isAssistant
                    ? "max-w-[82%] rounded-xl border border-border bg-white/70 p-3 text-sm leading-6 text-navy"
                    : "max-w-[82%] rounded-xl bg-navy p-3 text-sm leading-6 text-cream"
                }
              >
                {message.content}
              </div>
              {!isAssistant ? (
                <span className="mt-1 rounded-full bg-navy/10 p-2 text-navy">
                  <Icon className="h-4 w-4" />
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3">
        <Textarea
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask how auth, APIs, caching, or database access works..."
          className="min-h-20 resize-none"
        />
        <Button type="submit" className="self-end" disabled={mutation.isPending}>
          <Send className="h-4 w-4" />
          Ask repo AI
        </Button>
      </form>
    </div>
  );
}
