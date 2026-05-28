import { NextResponse } from "next/server";
import { z } from "zod";

import { analyzeGitHubUrl, analyzeZipFile, getDemoAnalysis } from "@/services/analysis-engine";

export const runtime = "nodejs";

const githubSchema = z.object({
  githubUrl: z.string().url(),
});

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file");

      if (!(file instanceof File)) {
        return NextResponse.json(
          { error: "Attach a repository ZIP file before starting analysis." },
          { status: 400 },
        );
      }

      const analysis = await analyzeZipFile(file);
      return NextResponse.json({ analysis });
    }

    const body = await request.json().catch(() => ({}));

    if (body?.mode === "demo") {
      return NextResponse.json({ analysis: getDemoAnalysis() });
    }

    const { githubUrl } = githubSchema.parse(body);
    const analysis = analyzeGitHubUrl(githubUrl);
    return NextResponse.json({ analysis });
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? "Enter a valid GitHub repository URL."
        : error instanceof Error
          ? error.message
          : "Analysis failed. Try another repository.";

    return NextResponse.json({ error: message }, { status: 400 });
  }
}
