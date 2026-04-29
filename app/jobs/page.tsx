import type { Metadata } from "next";
import { DashboardPage } from "@/components/applyflow/pages/dashboard-page";

export const metadata: Metadata = {
  title: "Dashboard — ApplyFlow",
  description: "Track every job application, interview, and offer in one focused dashboard.",
};

export default function JobsPage() {
  return <DashboardPage />;
}
