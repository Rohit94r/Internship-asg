import { NextResponse } from "next/server";

import { getDemoAnalysis } from "@/services/analysis-engine";

export async function GET() {
  return NextResponse.json({ analysis: getDemoAnalysis() });
}
