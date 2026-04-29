import type { Metadata } from "next";
import { JobDetailPage } from "@/components/applyflow/pages/job-detail-page";

export const metadata: Metadata = {
  title: "Application — ApplyFlow",
  description: "Application details.",
};

export default async function JobByIdPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <JobDetailPage id={id} />;
}
