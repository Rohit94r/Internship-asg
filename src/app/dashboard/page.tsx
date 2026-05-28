import type { Metadata } from "next";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Analyze repositories, inspect architecture, and chat with repo-aware AI.",
};

export default function DashboardPage() {
  return <DashboardShell />;
}
