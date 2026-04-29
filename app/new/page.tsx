import type { Metadata } from "next";
import { NewJobPage } from "@/components/applyflow/pages/new-job-page";

export const metadata: Metadata = {
  title: "Add application — ApplyFlow",
  description: "Log a new job application.",
};

export default function Page() {
  return <NewJobPage />;
}
