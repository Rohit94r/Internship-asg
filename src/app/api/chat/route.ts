import { NextResponse } from "next/server";
import { z } from "zod";

import { demoAnalysis } from "@/lib/constants";
import { answerRepoQuestion } from "@/services/repo-chat";

export const runtime = "nodejs";

const chatSchema = z.object({
  question: z.string().trim().min(2).max(800),
  analysis: z.any().optional(),
});

export async function POST(request: Request) {
  try {
    const body = chatSchema.parse(await request.json());
    const message = await answerRepoQuestion({
      question: body.question,
      analysis: body.analysis ?? demoAnalysis,
    });

    return NextResponse.json({ message });
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? "Ask a repository question with at least two characters."
        : "Repo chat could not answer right now.";

    return NextResponse.json({ error: message }, { status: 400 });
  }
}
