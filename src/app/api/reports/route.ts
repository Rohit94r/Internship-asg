import { NextResponse } from "next/server";

import { demoAnalysis } from "@/lib/constants";

export const runtime = "nodejs";

export async function GET() {
  try {
    return NextResponse.json({
      reports: [
        {
          id: demoAnalysis.repositoryId,
          repositoryName: demoAnalysis.repositoryName,
          productionScore: demoAnalysis.productionScore,
          securityScore: demoAnalysis.securityScore,
          scalabilityScore: demoAnalysis.scalabilityScore,
          aiQualityScore: demoAnalysis.aiQualityScore,
          issueCount: demoAnalysis.issues.length,
          framework: demoAnalysis.framework,
          language: demoAnalysis.language,
          generatedAt: demoAnalysis.generatedAt,
        },
      ],
    });
  } catch {
    return NextResponse.json({ error: "Could not load reports." }, { status: 500 });
  }
}
