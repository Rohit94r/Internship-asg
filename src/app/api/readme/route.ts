import { NextResponse } from "next/server";
import { z } from "zod";

import { demoAnalysis } from "@/lib/constants";
import { generateReadmeMarkdown } from "@/services/readme-generator";

const readmeSchema = z.object({
  analysis: z.any().optional(),
});

export async function POST(request: Request) {
  try {
    const body = readmeSchema.parse(await request.json().catch(() => ({})));
    const markdown = generateReadmeMarkdown(body.analysis ?? demoAnalysis);
    return NextResponse.json({ markdown });
  } catch {
    return NextResponse.json(
      { error: "README generation failed. Refresh the analysis and try again." },
      { status: 400 },
    );
  }
}
