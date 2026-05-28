"use server";

import { getDemoAnalysis } from "@/services/analysis-engine";

export async function loadDemoAnalysisAction() {
  return getDemoAnalysis();
}
