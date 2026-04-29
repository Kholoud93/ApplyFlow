import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { addJob } from "@/data/jobs-store";
import { PageShell } from "@/components/applyflow/page-shell";
import { JobForm } from "@/components/applyflow/job-form";

export const Route = createFileRoute("/new")({
  component: NewJobPage,
  head: () => ({
    meta: [
      { title: "Add application — ApplyFlow" },
      { name: "description", content: "Log a new job application." },
    ],
  }),
});

function NewJobPage() {
  const navigate = useNavigate();
  return (
    <PageShell>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">New application</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">Capture the essentials — you can refine the details later.</p>

        <div className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <JobForm
            submitLabel="Add application"
            onSubmit={(data) => {
              const job = addJob(data);
              navigate({ to: "/jobs/$id", params: { id: job.id } });
            }}
            onCancel={() => navigate({ to: "/" })}
          />
        </div>
      </motion.div>
    </PageShell>
  );
}
