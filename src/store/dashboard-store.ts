import { create } from "zustand";

import { demoAnalysis } from "@/lib/constants";
import type { AnalysisResult, DashboardTab } from "@/types/analysis";

type DashboardState = {
  activeTab: DashboardTab;
  analysis: AnalysisResult;
  setActiveTab: (tab: DashboardTab) => void;
  setAnalysis: (analysis: AnalysisResult) => void;
};

export const useDashboardStore = create<DashboardState>((set) => ({
  activeTab: "overview",
  analysis: demoAnalysis,
  setActiveTab: (activeTab) => set({ activeTab }),
  setAnalysis: (analysis) => set({ analysis }),
}));
